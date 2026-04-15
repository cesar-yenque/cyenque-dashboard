// dashboard.service.ts

import { Injectable } from '@nestjs/common';
import { getWeather } from '../../infrastructure/external/weather.api';
import { getBitcoin } from '../../infrastructure/external/bitcoin.api';
import { DashboardResponseDto } from '../../domain/dto/dashboard-response.dto';
import { DashboardMapper } from 'src/dashboard/application/mappers/dashboard.mapper';

@Injectable()
export class DashboardService {

  async getDashboardData(city: string): Promise<DashboardResponseDto> {

    const [weatherRes, btcRes] = await Promise.allSettled([
      getWeather(city),
      getBitcoin(),
    ]);

    const result = DashboardMapper.combine(weatherRes ?? {}, btcRes ?? {});

    // Weather
    if (weatherRes.status !== 'fulfilled') {
      result.errors ? result.errors['weather'] = this.normalizeError(weatherRes.reason) : {};
    }

    // Bitcoin
    if (btcRes.status !== 'fulfilled') {
      result.errors ? result.errors['bitcoin'] = this.normalizeError(btcRes.reason) : {};
    }

    return result;
  }

  private normalizeError(error: any) {
    return {
      message: error.message,
      status: error.status ?? 'UNKNOWN',
      source: error.source ?? 'external'
    };
  }
}