import { Dashboard } from "./dashboard.model";

export interface DashboardResponse {
  data: Dashboard;
  errors: string[];
}