// 資料規格見 docs/activities.md

export type Link = { url: string; title?: string };
export type Report = { date: string; outlet: string; title: string; url: string };

export type ActivityEvent = {
  id: string;
  date: string;
  end_date?: string;
  type: string;
  category: string;
  count?: number;
  title: string;
  topics: string[];
  role: string;
  participants: number | null;
  partners: string;
  location: string;
  result: string;
  links: Link[];
  reports: Report[];
};

export type HiddenSummary = { period: string; category: string; type: string; events: number; reports: number };

export type ActivitiesData = {
  as_of?: string;
  type_categories: Record<string, string>;
  events: ActivityEvent[];
  hidden: HiddenSummary[];
};

export type Outlet = { name: string; type: string; aliases?: string[] };
export type Outlets = Record<string, Outlet>;
