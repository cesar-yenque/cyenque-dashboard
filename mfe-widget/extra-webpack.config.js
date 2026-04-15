const singleSpaAngularWebpack = require('single-spa-angular/lib/webpack').default;

module.exports = (config, options) => {
  const singleSpaConfig = singleSpaAngularWebpack(config, options);

  return {
    ...singleSpaConfig,

    output: {
      ...singleSpaConfig.output,
      libraryTarget: 'system',
      uniqueName: 'mfe-widget',
      publicPath: 'auto',
    },

    experiments: {
      outputModule: false,
    },
  };
};
