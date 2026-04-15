// 🔥 mocks
jest.mock('single-spa', () => ({
  registerApplication: jest.fn(),
  start: jest.fn(),
}));

jest.mock('single-spa-layout', () => ({
  constructRoutes: jest.fn(() => ({})),
  constructApplications: jest.fn(() => [
    {
      name: 'test-app',
      app: jest.fn(),
      activeWhen: ['/'],
    }
  ]),
  constructLayoutEngine: jest.fn(() => ({
    activate: jest.fn(),
    deactivate: jest.fn(),
  })),
}));

jest.mock('../src/microfrontend-layout.html', () => `
  <single-spa-router></single-spa-router>
`, { virtual: true });

describe('Root Config', () => {

  beforeEach(() => {
    jest.resetModules();
  });

  it('should register applications', () => {

    jest.isolateModules(() => {
      const { registerApplication } = require('single-spa');
      require('../src/finance-dashboard-root-config');

      expect(registerApplication).toHaveBeenCalled();
    });

  });

  it('should start single-spa', () => {

    jest.isolateModules(() => {
      const { start } = require('single-spa');
      require('../src/finance-dashboard-root-config');

      expect(start).toHaveBeenCalled();
    });

  });

});