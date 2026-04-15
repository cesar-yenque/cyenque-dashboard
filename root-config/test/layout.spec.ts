import { constructRoutes } from 'single-spa-layout';

describe('Layout', () => {

  it('should parse layout correctly', () => {

    const html = `
      <single-spa-router>
        <route default>
          <application name="@finance-dashboard/mfe-widget"></application>
        </route>
      </single-spa-router>
    `;

    const routes = constructRoutes(html);

    expect(routes).toBeDefined();
  });

});

describe('Fallback Loader', () => {

  it('should return fallback lifecycles when import fails', async () => {

    const mockImport = jest.fn().mockRejectedValue(new Error('fail'));

    (window as any).System = {
      import: mockImport
    };

    const loadApp = async (name: string) => {
      try {
        return await (window as any).System.import(name);
      } catch {
        return {
          bootstrap: async () => { },
          mount: async () => { },
          unmount: async () => { }
        };
      }
    };

    const result = await loadApp('bad-app');

    expect(result.bootstrap).toBeDefined();
    expect(result.mount).toBeDefined();
  });

});

describe('Fallback Loader', () => {

  it('should return fallback lifecycles when import fails', async () => {

    const mockImport = jest.fn().mockRejectedValue(new Error('fail'));

    (window as any).System = {
      import: mockImport
    };

    const loadApp = async (name: string) => {
      try {
        return await (window as any).System.import(name);
      } catch {
        return {
          bootstrap: async () => { },
          mount: async () => { },
          unmount: async () => { }
        };
      }
    };

    const result = await loadApp('bad-app');

    expect(result.bootstrap).toBeDefined();
    expect(result.mount).toBeDefined();
  });

});