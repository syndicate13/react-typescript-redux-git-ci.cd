// craco.config.js
const path = require('path');
const CopyWebpackPlugin = require('copy-webpack-plugin');

module.exports = {
  webpack: {
    configure: webpackConfig => {
      // Настройка для загрузки .wasm файлов
      webpackConfig.module.rules.push({
        test: /\.wasm$/,
        type: 'javascript/auto',
      });

      return webpackConfig;
    },
  },
};
