import { inject } from '@angular/core';
import { DASHBOARD_REPOSITORY, DashboardRepository } from '../../domain/repositories/dashboard.repository';

export class GetDashboardUseCase {

  private repo = inject(DASHBOARD_REPOSITORY);

  execute(city: string) {
    return this.repo.getDashboard(city);
  }
}