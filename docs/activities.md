# 行動記錄 (activities) 資料規格

## 資料流程

```
source/工作成果登記表.xlsx   （不進版控）
        │  scripts/build_activities.py
        ▼
activities.json （公開，commit）   ← activities.html 以 fetch 載入
activities.html 內嵌媒體表（outlets，人工維護）
```

- excel 是唯一的資料來源，建置腳本只讀不寫。
- 建置：`python3 scripts/build_activities.py`（`--dry-run` 只檢查不寫檔；`--accept <id>` 見建置規則；`--fresh` 不與既有 `activities.json` 比對，用於整批重整資料）。
- 「不公開」事件的細節（名稱、日期、連結、報導、合作單位…）**不得**出現在任何 commit 的檔案；只輸出彙總數字（見 `hidden`）。

## `activities.json`

頂層為物件：

```json
{
  "as_of": "2026-12-15",
  "type_categories": { "記者會": "政策倡議", ... },
  "events": [ Event, ... ],
  "hidden": [ HiddenSummary, ... ]
}
```

- `type_categories`：「類型 → 大類」對照，取自 excel「統計」工作表 I:J，順序即頁面統計表的固定順序。
- `as_of`：最後統計日期，取所有事件（含不公開）的日期、結束日期與報導日期中最晚者；頁面顯示為「資料截止日 …」。

### Event

```json
{
  "id": "26-001",
  "date": "2026-01-05",
  "end_date": "2026-01-08",
  "type": "受訪",
  "category": "議題宣導",
  "count": 2,
  "title": "動保法修法「衝突熱區禁餵」等議題受訪",
  "topics": ["遊蕩動物管理", "動保法"],
  "role": "受訪",
  "participants": null,
  "partners": "",
  "location": "",
  "result": "",
  "links": [ { "url": "https://…", "title": "…" } ],
  "reports": [ Report, ... ]
}
```

| key | excel「成果」欄位 | 型別 | 說明 |
|---|---|---|---|
| `id` | ID | string | `YY-NNN`，不重複、不重用 |
| `date` | 日期 | string | `YYYY-MM-DD`，必須是真實日期 |
| `end_date` | 結束日期 | string | 僅跨日活動才有此 key |
| `type` | 類型 | string | 下拉選單值（B 欄），且須在大類對照表中 |
| `category` | 大類 | string | 依 `type_categories` 由類型帶出（excel 的大類欄是公式，不直接讀取） |
| `count` | 次數 | number | 這一筆代表幾次活動；僅 > 1 時輸出，統計一律依次數加總 |
| `title` | 名稱 | string | |
| `topics` | 議題 | string[] | 可複選，以逗號分隔；每項須為下拉選單值（A 欄） |
| `role` | 聯盟角色 | string | 可為 `""` |
| `participants` | 參與人數 | number \| null | |
| `partners` | 合作單位 | string | 可為 `""` |
| `location` | 地點 | string | 可為 `""` |
| `result` | 成果與後續 | string | 可為 `""`；文字中的網址會去除追蹤參數，頁面轉成連結（臉書顯示「（臉書貼文）」，其他顯示「連結」） |
| `links` | 佐證連結 | `{url, title?}[]` | 主要連結（不一定是 FB 貼文），可填多筆（以空白或換行分隔），可為空陣列 |
| `links[].title` | 佐證連結說明（選填欄） | string | 逐行對應各連結，頁面當 tooltip；空白時不輸出，頁面改依網域產生說明 |
| `reports` | （「媒體報導」表依 ID 關聯） | Report[] | 可為空陣列 |

- `events` 依 `date` 由新到舊排序（同日依 `id` 由大到小）。
- 不輸出的 excel 欄位：不公開、媒體報導數（前端以 `reports.length` 計算）、資料來源、備註。
- 空值規則：文字缺值為 `""`，數字缺值為 `null`。

### Report

```json
{ "date": "2026-01-05", "outlet": "UDN", "title": "…", "url": "https://…" }
```

| key | excel「媒體報導」欄位 | 說明 |
|---|---|---|
| `date` | 刊出日期 | `YYYY-MM-DD` |
| `outlet` | 媒體 | 媒體表 id（見下） |
| `title` | 標題 | |
| `url` | 連結 | 已去除追蹤參數 |

- 依 `date` 由舊到新排序。
- 「事件名稱」「媒體類型」「備註」不輸出（前兩者由事件與媒體表取得）。

### HiddenSummary

不公開事件依「半年 × 類型」彙總：

```json
{ "period": "2025-H2", "category": "政策遊說", "type": "政策遊說", "events": 30, "reports": 0 }
```

- `events` 為次數加總（例如一筆記 30 次的未逐筆政策遊說）。
- `period` 取自事件日期：1–6 月為 `H1`（上半年），7–12 月為 `H2`（下半年）。依 `period` 由新到舊、再依 `type_categories` 順序排序。
- 頁面統計依大類／類型列出次數，包含這些不公開事件（不另外標示）；媒體報導數依刊出日期計算。事件列表最後若篩選範圍內有不公開事件，列出次數並以文字說明這些是正當成果、只是不揭露細節。

## 媒體表（outlets）

內嵌於 `activities.html`：

```html
<script type="application/json" id="outlets-data">
{
  "UDN": { "name": "聯合新聞網", "type": "平面/網路新聞", "aliases": ["聯合新聞網（寵物部落）"] },
  "CNA": { "name": "中央通訊社", "type": "通訊社" }
}
</script>
```

- key 是有語意的簡稱（例如 `UDN`、`CNA`、`中時`、`自由`），**人工維護**；一旦發布不改名。
- `name` 為顯示名稱，`type` 為媒體類型（下拉選單值），`aliases` 為選填，列出 excel 中其他寫法。
- 建置時，excel 的「媒體」以 `name` 或 `aliases` 對應 id；對不到，或「媒體類型」與表內 `type` 不同時，建置中止，須人工補表。

## 建置規則（由 `scripts/build_activities.py` 檢查）

中止（不輸出）：
- 日期不是真實日期。
- 類型、議題不在「下拉式選單選項」中，或類型不在大類對照表中；次數不是正整數。
- 事件 ID 重複，或媒體報導的事件 ID 對不到事件。
- 與既有 `activities.json` 同 id 的事件，`date` 或 `title` 不同 → 需人工確認是同一事件後以 `--accept <id>` 放行。
- 媒體名稱對不到媒體表，或媒體類型不一致。

自動處理／警告：
- 連結去除追蹤參數（`fbclid`、`utm_*`、`__cft__`、`__tn__` 等），保留辨識文章用的參數（`v=`、`unid=` 等）。
- Yahoo 新聞連結 → 警告，應人工換成原報導連結；確認找不到原報導的，列入腳本的 `ACCEPTED_YAHOO_URLS` 後不再警告。
