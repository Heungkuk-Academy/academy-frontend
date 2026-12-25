export interface DashboardKpi {
  surveyScore: number;
  surveyCount: number;
}

export interface TodayClassroomItem {
  reservationId: number;
  classroom: string;
  organization: string;
  purpose: string;
  people: number;
}

export interface SatisfactionData {
  staffService: number;
  cleanliness: number;
  facilities: number;
  cafeteria: number;
  pricing: number;
  totalCount: number;
}

export interface DashboardData {
  kpi: DashboardKpi;
  todayClassrooms: TodayClassroomItem[];
  satisfaction: SatisfactionData;
}
