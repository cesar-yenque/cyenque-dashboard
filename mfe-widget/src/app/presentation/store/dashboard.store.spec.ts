import { createDashboardStore } from './dashboard.store';

describe('DashboardStore', () => {

  it('should initialize with default state', () => {
    const store = createDashboardStore();

    expect(store.isLoading()).toBe(false);
    expect(store.data()).toBeNull();
    expect(store.error()).toBeNull();
  });

  it('should set loading state', () => {
    const store = createDashboardStore();

    store.setLoading();

    expect(store.isLoading()).toBe(true);
  });

  it('should set data correctly', () => {
    const store = createDashboardStore();

    const mockData = { city: 'Lima' };

    store.setData(mockData, []);

    expect(store.data()).toEqual(mockData);
    expect(store.isLoading()).toBe(false);
  });

  it('should set error correctly', () => {
    const store = createDashboardStore();

    store.setError('Error');

    expect(store.error()).toBe('Error');
    expect(store.isLoading()).toBe(false);
  });

});