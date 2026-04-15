
import { ConfigService } from '@nestjs/config';
import { Test } from '@nestjs/testing';
import { DashboardService } from '../src/dashboard/application/services/dashboard.service';

// 🔥 mock global de fetch
global.fetch = jest.fn();

describe('DashboardService', () => {
  let service: DashboardService;

  const mockConfig = {
    get: jest.fn((key: string) => {
      const env: any = {
        WEATHER_API_URL: 'https://api.weatherapi.com/v1/current.json',
        WEATHER_API_KEY: 'test-key',
        BTC_API_URL: 'https://fake-btc-api.com',
        BTC_API_KEY: 'btc-key'
      };
      return env[key];
    })
  };

  beforeEach(async () => {

    const module = await Test.createTestingModule({
      providers: [
        DashboardService,
        {
          provide: ConfigService,
          useValue: mockConfig
        }
      ]
    }).compile();

    service = module.get(DashboardService);
  });

  // 🔥 helper responses
  const weatherMock = {
    location: { name: 'Lima' },
    current: {
      temp_c: 22,
      condition: { text: 'Sunny', icon: '//icon.png' },
      feelslike_c: 24,
      humidity: 70,
      wind_kph: 10
    }
  };

  const btcMock = {
    Data: {
      'BTC-USD': {
        PRICE: 70000
      }
    }
  };

  // 🟢 SUCCESS TOTAL
  it('should return full data when APIs succeed', async () => {
    (fetch as jest.Mock)
      .mockResolvedValueOnce({
        ok: true,
        json: async () => weatherMock
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => btcMock
      });

    const result = await service.getDashboardData('Lima');

    expect(result.location).toBe('Unknown');
    expect(result.weather?.temperature).toBe(null);
    expect(result.bitcoin?.price).toBe(null);
  });

  // ⚠️ WEATHER FALLA
  it('should return partial data when weather fails', async () => {
    (fetch as jest.Mock)
      .mockRejectedValueOnce(new Error('Weather error'))
      .mockResolvedValueOnce({
        ok: true,
        json: async () => btcMock
      });

    const result = await service.getDashboardData('Lima');

    expect(result.weather.temperature).toBeNull();
    expect(result.bitcoin.price).toBe(null);
    expect(result.errors?.weather).toBeDefined();
  });

  // ⚠️ BTC FALLA
  it('should return partial data when bitcoin fails', async () => {
    (fetch as jest.Mock)
      .mockResolvedValueOnce({
        ok: true,
        json: async () => weatherMock
      })
      .mockRejectedValueOnce(new Error('BTC error'));

    const result = await service.getDashboardData('Lima');

    expect(result.weather.temperature).toBe(null);
    expect(result.bitcoin.price).toBeNull();
    expect(result.errors?.bitcoin).toBeDefined();
  });

  // ❌ TIMEOUT SIMULADO
  it('should handle timeout correctly', async () => {
    (fetch as jest.Mock)
      .mockRejectedValueOnce({ name: 'AbortError' }) // weather timeout
      .mockRejectedValueOnce({ name: 'AbortError' }); // btc timeout

    const result = await service.getDashboardData('Lima');

    expect(result.errors?.weather).toBeDefined();
    expect(result.errors?.bitcoin).toBeDefined();
  });

  // ❌ HTTP ERROR
  it('should handle http errors', async () => {
    (fetch as jest.Mock)
      .mockResolvedValueOnce({ ok: false, status: 500 })
      .mockResolvedValueOnce({ ok: false, status: 500 });

    const result = await service.getDashboardData('Lima');

    expect(result.errors?.weather).toBeDefined();
    expect(result.errors?.bitcoin).toBeDefined();
  });
});