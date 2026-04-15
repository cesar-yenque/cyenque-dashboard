import { provideHttpClient } from '@angular/common/http';
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { DASHBOARD_REPOSITORY } from './domain/repositories/dashboard.repository';
import { DashboardRepositoryImpl } from './infrastructure/repositories/dashboard.repository.impl';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(),
    {
      provide: DASHBOARD_REPOSITORY,
      useClass: DashboardRepositoryImpl
    }
  ]
};
