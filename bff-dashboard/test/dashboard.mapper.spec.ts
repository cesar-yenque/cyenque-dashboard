import { DashboardMapper } from '../src/dashboard/application/mappers/dashboard.mapper';

describe('DashboardMapper', () => {

  it('should map weather api correctly', () => {
    const api = {
      value: {
        location: { name: 'Lima' },
        current: {
          temp_c: 22,
          condition: { text: 'Sunny', icon: '//icon.png' },
          feelslike_c: 24,
          humidity: 70,
          wind_kph: 10
        }
      }
    };

    const result = DashboardMapper.fromWeatherApi(api);

    expect(result.location).toBe('Lima');
    expect(result.weather.temperature).toBe(22);
    expect(result.weather.condition).toBe('Sunny');
    expect(result.weather.icon).toContain('https');
  });

  it('should handle missing data safely', () => {
    const result = DashboardMapper.fromWeatherApi({});

    expect(result.weather.temperature).toBeNull();
    expect(result.weather.condition).toBe('N/A');
  });

});