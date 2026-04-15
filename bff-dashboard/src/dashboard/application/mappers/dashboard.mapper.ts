export class DashboardMapper {

  static fromWeatherApi(weather: any) {

    const source = weather?.value ?? weather ?? {};

    const current = source?.current ?? null;
    const condition = current?.condition ?? null;

    return {
      location: source?.location?.name ?? 'Unknown',
      country: source?.location?.country ?? 'Unknown',

      weather: {
        temperature: current?.temp_c ?? null,
        condition: condition?.text ?? 'N/A',

        icon: condition?.icon
          ? `https:${condition.icon}`
          : null,

        feelsLike: current?.feelslike_c ?? null,
        humidity: current?.humidity ?? null,
        wind: current?.wind_kph ?? null
      }
    };
  }

  static combine(weather: any, bitcoin: any) {

    const source = bitcoin?.value ?? bitcoin ?? {};

    return {
      ...this.fromWeatherApi(weather),

      bitcoin: {
        price: source.VALUE ?? null,
        lastUpdate: source.VALUE_LAST_UPDATE_TS ?? null,
        instrument: source.INSTRUMENT ?? null,
        flag: source.VALUE_FLAG ?? null,
        volume: source.CURRENT_HOUR_VOLUME ?? null,
        percentage: source.CURRENT_HOUR_CHANGE_PERCENTAGE ?? null,
      },
      errors: {}
    };
  }
}