export interface TimePeriod {
  id: number;
  title: string;
  startYear: number;
  endYear: number;
  events: {
    year: number;
    text: string;
  }[];
}
