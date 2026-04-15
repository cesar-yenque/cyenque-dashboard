import { Dashboard } from '../../domain/models/dashboard.model';

export class DashboardMapper {

  static toDomain(api: any): Dashboard {

    return {
      city: api.location ?? 'N/A',
      country: api.country ?? 'N/A',

      temperature: api.weather?.temperature ?? null,
      condition: api.weather?.condition ?? 'N/A',
      icon: api.weather?.icon ?? 'N/A',
      feelsLike: api.weather?.feelsLike ?? null,
      humidity: api.weather?.humidity ?? null,
      wind: api.weather?.wind ?? null,

      btcPrice: api.bitcoin?.price ?? null,
      btcLastUpdate: api.bitcoin?.lastUpdate ?? null,
      btcInstrument: api.bitcoin?.instrument ?? null,
      btcFlag: api.bitcoin?.flag ?? null,
      btcPercentage: api.bitcoin?.percentage ?? null,
      btcVolume: api.bitcoin?.volume ?? null,
    };
  }

  static extractErrors(api: any): string[] {
    const errors: string[] = [];

    if (!api.weather) {
      errors.push('Clima no disponible');
    }

    if (!api.bitcoin) {
      errors.push('Bitcoin no disponible');
    }

    if (api.errors && Object.keys(api.errors).length) {
      errors.push('Error en APIs externas');
    }

    return errors;
  }
}