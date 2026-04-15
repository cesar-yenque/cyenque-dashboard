import { Observable } from 'rxjs';
import { Dashboard } from '../models/dashboard.model';
import { InjectionToken } from '@angular/core';
import { DashboardResponse } from '../models/dashboard-response.model';

export abstract class DashboardRepository {
  abstract getDashboard(city: string): Observable<DashboardResponse>;
}

export const DASHBOARD_REPOSITORY =
  new InjectionToken<DashboardRepository>('DashboardRepository');