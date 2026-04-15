import { Controller, Get, Query } from '@nestjs/common';
import { DashboardService } from './application/services/dashboard.service';

@Controller('api/dashboard-widget')
export class DashboardController {
  constructor(private readonly service: DashboardService) { }

  @Get()
  getData(@Query('city') city = 'Lima') {
    return this.service.getDashboardData(city);
  }
}