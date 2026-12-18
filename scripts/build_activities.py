#!/usr/bin/env python3
"""從工作成果登記表 (xlsx) 建置 activities.json。規格見 docs/activities.md。

用法：
    python3 scripts/build_activities.py [XLSX] [--accept ID ...] [--dry-run] [--fresh]

- excel 只讀不寫。
- 媒體表從 activities.html 的 <script id="outlets-data"> 讀取（人工維護）。
- 檢查失敗會列出所有問題並以非 0 結束，不寫出檔案。
"""
import argparse
import collections
import datetime
import json
import re
import sys
from pathlib import Path
from urllib.parse import parse_qsl, urlencode, urlsplit, urlunsplit

import openpyxl

ROOT = Path(__file__).resolve().parent.parent
DEFAULT_XLSX = ROOT / "source" / "工作成果登記表.xlsx"
OUT_JSON = ROOT / "activities.json"
HTML = ROOT / "activities.html"

# 「成果」表欄位 → JSON key（依表頭名稱取欄，不依欄位順序）
EVENT_COLS = {
    "ID": "id", "日期": "date", "類型": "type", "名稱": "title", "議題": "topics",
    "聯盟角色": "role", "不公開": "hidden", "參與人數": "participants",
    "合作單位": "partners", "地點": "location", "成果與後續": "result",
    "佐證連結": "link", "結束日期": "end_date", "次數": "count",
}
# 選填欄位：excel 沒有這欄也不算錯
OPTIONAL_EVENT_COLS = {"佐證連結說明": "link_title"}  # 多筆連結時逐行對應
REPORT_COLS = {
    "事件ID": "event_id", "刊出日期": "date", "媒體": "outlet",
    "媒體類型": "outlet_type", "標題": "title", "連結": "url",
}

# 已人工確認找不到原報導、接受使用的 Yahoo 新聞連結
ACCEPTED_YAHOO_URLS = {
    # 26-010 台北鼠害擬投藥（已確認無原報導可替換）
    "https://tw.news.yahoo.com/%E5%8F%B0%E5%8C%97%E9%BC%A0%E5%AE%B3%E6%93%AC%E6%8A%95%E8%97%A5-%E8%AD%B0%E5%93%A1%E6%89%B9%E6%BF%AB%E7%94%A8%E8%97%A5%E5%8A%91%E6%81%90%E7%94%9F%E6%85%8B%E5%A4%B1%E8%A1%A1%E5%AF%B5%E7%89%A9%E4%B8%AD%E6%AF%92-093834840.html",
}

URL_IN_TEXT = re.compile(r"https?://[^\s，。、；）)」』】]+")

TRACKING_PARAMS = re.compile(r"^(utm_.*|fbclid|gclid|igshid|mibextid|__cft__.*|__tn__|ref_src|ocid|cvid)$")


class Problems:
    def __init__(self):
        self.errors, self.warnings = [], []

    def error(self, msg):
        self.errors.append(msg)

    def warn(self, msg):
        self.warnings.append(msg)


def read_sheet(ws, colmap, p, sheet, optional=None):
    rows = ws.iter_rows(values_only=True)
    header = next(rows)
    idx = {}
    for name, key in (optional or {}).items():
        idx[key] = header.index(name) if name in header else len(header) + 999
    for name, key in colmap.items():
        if name not in header:
            p.error(f"[{sheet}] 找不到欄位「{name}」")
        else:
            idx[key] = header.index(name)
    out = []
    for n, row in enumerate(rows, start=2):
        if not row or all(v is None for v in row):
            continue
        rec = {key: row[i] if i < len(row) else None for key, i in idx.items()}
        rec["_row"] = n
        out.append(rec)
    return out


def text(v):
    if v is None:
        return ""
    return str(v).strip()


def to_date(v, where, p, required=True):
    if v is None or v == "":
        if required:
            p.error(f"{where}：缺少日期")
        return None
    if isinstance(v, datetime.datetime):
        return v.date().isoformat()
    if isinstance(v, datetime.date):
        return v.isoformat()
    s = str(v).strip()
    if re.fullmatch(r"\d{4}-\d{2}-\d{2}", s):
        try:
            return datetime.date.fromisoformat(s).isoformat()
        except ValueError:
            pass
    p.error(f"{where}：日期不合法「{s}」")
    return None


def clean_url(url, where, p):
    url = text(url)
    if not url:
        return ""
    if not url.startswith("http"):
        p.error(f"{where}：連結不是網址「{url}」")
        return url
    parts = urlsplit(url)
    pairs = parse_qsl(parts.query, keep_blank_values=True)
    query = [(k, v) for k, v in pairs if not TRACKING_PARAMS.match(k)]
    cleaned = url
    if len(query) != len(pairs):
        cleaned = urlunsplit((parts.scheme, parts.netloc, parts.path, urlencode(query), parts.fragment))
    if "yahoo.com" in parts.netloc and cleaned not in ACCEPTED_YAHOO_URLS:
        p.warn(f"{where}：Yahoo 新聞連結，請換成原報導連結 {cleaned}")
    return cleaned


def clean_text_urls(s, where, p):
    """文字中夾帶的網址也去除追蹤參數。"""
    return URL_IN_TEXT.sub(lambda m: clean_url(m.group(0), where, p), s)


def parse_links(value, titles, where, p):
    """佐證連結可填多筆（以空白或換行分隔）；說明欄逐行對應。"""
    urls = text(value).split()
    title_lines = [t.strip() for t in text(titles).splitlines()]
    if title_lines and len(title_lines) != len(urls):
        p.warn(f"{where}：佐證連結 {len(urls)} 筆，說明 {len(title_lines)} 行，數量不一致")
    links = []
    for i, u in enumerate(urls):
        link = {"url": clean_url(u, where, p)}
        if i < len(title_lines) and title_lines[i]:
            link["title"] = title_lines[i]
        links.append(link)
    return links


def load_outlets(p):
    m = re.search(r'<script type="application/json" id="outlets-data">(.*?)</script>',
                  HTML.read_text(encoding="utf-8"), re.S)
    if not m:
        p.error(f"{HTML.name} 找不到 outlets-data 區塊")
        return {}, {}
    outlets = json.loads(m.group(1))
    by_name = {}
    for oid, o in outlets.items():
        for name in [o["name"], *o.get("aliases", [])]:
            if name in by_name:
                p.error(f"媒體表：名稱「{name}」同時對到 {by_name[name]} 與 {oid}")
            by_name[name] = oid
    return outlets, by_name


def load_type_categories(wb, p):
    """「統計」工作表 I:J 的「類型 → 大類」對照表（依表上順序）。"""
    mapping = {}
    for row in wb["統計"].iter_rows(min_row=1, min_col=9, max_col=10, values_only=True):
        t, c = (text(v) for v in row)
        if not t or (t, c) == ("類型", "大類"):
            continue
        if not c:
            p.error(f"[統計 I:J] 類型「{t}」沒有對應大類")
        mapping[t] = c
    if not mapping:
        p.error("[統計 I:J] 找不到「類型 → 大類」對照表")
    return mapping


def load_options(wb):
    """「下拉式選單選項」：A 欄議題、B 欄類型。"""
    topics, types = set(), set()
    for row in wb["下拉式選單選項"].iter_rows(values_only=True):
        if len(row) > 0 and text(row[0]):
            topics.add(text(row[0]))
        if len(row) > 1 and text(row[1]):
            types.add(text(row[1]))
    return topics, types


def build(xlsx, accept, p, fresh=False):
    outlets, outlet_by_name = load_outlets(p)
    wb = openpyxl.load_workbook(xlsx, read_only=True)
    raw_events = read_sheet(wb["成果"], EVENT_COLS, p, "成果", OPTIONAL_EVENT_COLS)
    raw_reports = read_sheet(wb["媒體報導"], REPORT_COLS, p, "媒體報導")
    type_categories = load_type_categories(wb, p)
    topic_options, type_options = load_options(wb)
    wb.close()

    events, hidden_ids = {}, set()
    for r in raw_events:
        where = f"[成果 第{r['_row']}列 {text(r['id'])}]"
        eid = text(r["id"])
        if not re.fullmatch(r"\d{2}-\d{3}", eid):
            p.error(f"{where}：ID 格式不合「{eid}」")
        if eid in events:
            p.error(f"{where}：ID 重複")
            continue
        date = to_date(r["date"], where, p)
        end = to_date(r["end_date"], where + " 結束日期", p, required=False)
        if date and eid[:2] != date[2:4]:
            p.warn(f"{where}：ID 年份與日期 {date} 不一致")
        if date and end and end < date:
            p.error(f"{where}：結束日期 {end} 早於日期 {date}")
        participants = r["participants"]
        if participants is not None and not isinstance(participants, (int, float)):
            p.error(f"{where}：參與人數不是數字「{participants}」")
        count = r["count"]
        if count in (None, ""):
            count = 1
        elif not isinstance(count, int) or count < 1:
            p.error(f"{where}：次數須為正整數「{count}」")
            count = 1
        etype = text(r["type"])
        topics = [t.strip() for t in re.split(r"[,，、]", text(r["topics"])) if t.strip()]
        if etype and etype not in type_options:
            p.error(f"{where}：類型「{etype}」不在下拉選單選項")
        if etype and etype not in type_categories:
            p.error(f"{where}：類型「{etype}」不在「統計」I:J 的大類對照表")
        for t in topics:
            if t not in topic_options:
                p.error(f"{where}：議題「{t}」不在下拉選單選項")
        if len(set(topics)) != len(topics):
            p.warn(f"{where}：議題重複 {topics}")
        ev = {
            "id": eid, "date": date,
            **({"end_date": end} if end and end != date else {}),
            "type": etype, "category": type_categories.get(etype, ""),
            **({"count": count} if count > 1 else {}),
            "title": text(r["title"]), "topics": list(dict.fromkeys(topics)),
            "role": text(r["role"]),
            "participants": participants if isinstance(participants, (int, float)) else None,
            "partners": text(r["partners"]), "location": text(r["location"]),
            "result": clean_text_urls(text(r["result"]), where, p),
            "links": parse_links(r["link"], r["link_title"], where, p),
            "reports": [],
        }
        for k in ("type", "title", "topics"):
            if not ev[k]:
                p.error(f"{where}：缺少 {k}")
        events[eid] = ev
        if r["hidden"] is True:
            hidden_ids.add(eid)
        elif r["hidden"] not in (False, None):
            p.error(f"{where}：不公開欄位值不合「{r['hidden']}」")

    for r in raw_reports:
        eid = text(r["event_id"])
        where = f"[媒體報導 第{r['_row']}列 {eid}]"
        if eid not in events:
            p.error(f"{where}：事件 ID 對不到事件")
            continue
        name = text(r["outlet"])
        oid = outlet_by_name.get(name)
        if not oid:
            p.error(f"{where}：媒體「{name}」不在媒體表（activities.html）")
        elif text(r["outlet_type"]) and text(r["outlet_type"]) != outlets[oid]["type"]:
            p.error(f"{where}：媒體「{name}」類型「{text(r['outlet_type'])}」與媒體表「{outlets[oid]['type']}」不同")
        url = clean_url(r["url"], where, p)
        if not url:
            p.error(f"{where}：缺少連結")
        events[eid]["reports"].append({
            "date": to_date(r["date"], where, p),
            "outlet": oid or name, "title": text(r["title"]), "url": url,
        })

    # 與既有 activities.json 比對同 id
    if OUT_JSON.exists() and not fresh:
        old = {e["id"]: e for e in json.loads(OUT_JSON.read_text(encoding="utf-8"))["events"]}
        for eid, ev in events.items():
            o = old.get(eid)
            if eid in hidden_ids:
                if o:
                    p.warn(f"[{eid}] 原本公開，現在改為不公開，將從 activities.json 移除")
                continue
            if o and (o["date"], o["title"]) != (ev["date"], ev["title"]) and eid not in accept:
                p.error(f"[{eid}] 與既有 activities.json 不同，確認是同一事件後加 --accept {eid}：\n"
                        f"    舊：{o['date']} {o['title']}\n    新：{ev['date']} {ev['title']}")
        for eid in old.keys() - events.keys():
            p.warn(f"[{eid}] 在既有 activities.json 中，但 excel 已沒有此事件，將移除")

    public = [e for e in events.values() if e["id"] not in hidden_ids]
    for e in public:
        e["reports"].sort(key=lambda x: (x["date"] or "", x["outlet"]))
    public.sort(key=lambda e: (e["date"] or "", e["id"]), reverse=True)

    # 不公開事件依「半年 × 類型」彙總（events 依次數加總），period 例如 2026-H1
    type_order = list(type_categories)
    summary = collections.Counter()
    for eid in hidden_ids:
        e = events[eid]
        if not e["date"]:
            continue
        key = (period_of(e["date"]), e["type"])
        summary[key, "events"] += e.get("count", 1)
        summary[key, "reports"] += len(e["reports"])
    keys = sorted({k for k, _ in summary},
                  key=lambda k: type_order.index(k[1]) if k[1] in type_order else len(type_order))
    keys.sort(key=lambda k: k[0], reverse=True)
    hidden = [{"period": per, "category": type_categories.get(t, ""), "type": t,
               "events": summary[(per, t), "events"], "reports": summary[(per, t), "reports"]}
              for per, t in keys]

    # 最後統計日期：所有事件（含不公開）與報導中最新的日期
    dates = [d for e in events.values() for d in (e["date"], e.get("end_date")) if d]
    dates += [r["date"] for e in events.values() for r in e["reports"] if r["date"]]
    as_of = max(dates) if dates else None

    return {"as_of": as_of, "type_categories": type_categories, "events": public, "hidden": hidden}


def period_of(date):
    return f"{date[:4]}-H{1 if int(date[5:7]) <= 6 else 2}"


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("xlsx", nargs="?", default=str(DEFAULT_XLSX))
    ap.add_argument("--accept", action="append", default=[], metavar="ID",
                    help="確認同 id 事件內容變更是同一事件")
    ap.add_argument("--dry-run", action="store_true", help="只檢查，不寫檔")
    ap.add_argument("--fresh", action="store_true",
                    help="視為全新狀態，不與既有 activities.json 比對同 id 事件")
    args = ap.parse_args()

    p = Problems()
    data = build(args.xlsx, set(args.accept), p, fresh=args.fresh)
    for w in p.warnings:
        print("警告：" + w, file=sys.stderr)
    if p.errors:
        for e in p.errors:
            print("錯誤：" + e, file=sys.stderr)
        print(f"共 {len(p.errors)} 個錯誤，未寫出檔案。", file=sys.stderr)
        sys.exit(1)

    n_reports = sum(len(e["reports"]) for e in data["events"])
    by_cat = collections.Counter()
    for e in data["events"]:
        by_cat[e["category"]] += e.get("count", 1)
    for h in data["hidden"]:
        by_cat[h["category"]] += h["events"]
    h_events = sum(h["events"] for h in data["hidden"])
    h_reports = sum(h["reports"] for h in data["hidden"])
    print(f"公開事件 {len(data['events'])} 件、報導 {n_reports} 篇；不公開事件 {h_events} 件、報導 {h_reports} 篇")
    print("各大類次數（含不公開）：" + "、".join(f"{c} {n}" for c, n in by_cat.items()))
    if args.dry_run:
        return
    OUT_JSON.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"已寫出 {OUT_JSON.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
