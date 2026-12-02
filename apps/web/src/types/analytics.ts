export type AnalyticsCounts = {
  submissions: number;
  aiWarnings: number;
  byStatus: Record<string, number>;
};

export type AnalyticsCategory = AnalyticsCounts & {
  name: string;
};

export type AnalyticsTrend = {
  period: string;
  submissions: number;
  aiWarnings: number;
};

export type IsoDistribution = {
  iso: number;
  count: number;
};

export type AnalyticsFilmStock = {
  name: string;
  count: number;
};

export type AnalyticsLab = {
  name: string;
  count: number;
};

export type AnalyticsCamera = {
  name: string;
  count: number;
};

export type ContestAnalytics = {
  contest: {
    id: string;
    name: string;
  };
  totals: AnalyticsCounts;
  categories: AnalyticsCategory[];
  filmStocks: AnalyticsFilmStock[];
  isoDistribution: IsoDistribution[];
  labs: AnalyticsLab[];
  cameras: AnalyticsCamera[];
  report: string | null;
};

export type AnalyticsEnvelope<T> = {
  code: number;
  message: string;
  data: T | null;
  error: string | null;
};
