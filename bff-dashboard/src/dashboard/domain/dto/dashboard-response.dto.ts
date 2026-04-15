export interface DashboardResponseDto {
  location: string | null;
  country: string | null;
  weather: {
    temperature: number | null;
    condition: string | null;
    icon: string | null;
    feelsLike: number | null;
    humidity: number | null;
    wind: number | null;
  };
  bitcoin: {
    price: number | null;
    lastUpdate: number | null;
    instrument: string | null;
    flag: string | null;
    percentage: number | null;
  };
  errors?: Record<string, any>;
}