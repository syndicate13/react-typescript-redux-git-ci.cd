// craco.config.js
const path = require('path');
const CopyWebpackPlugin = require('copy-webpack-plugin');

module.exports = {
  webpack: {
    configure: webpackConfig => {
      // Добавляем Cesium в resolve
      webpackConfig.resolve.alias = {
        ...webpackConfig.resolve.alias,
        cesium: path.resolve(__dirname, 'node_modules/cesium'),
      };

      // Добавляем плагин для копирования статических файлов Cesium
      webpackConfig.plugins.push(
        new CopyWebpackPlugin({
          patterns: [
            {
              from: path.join(__dirname, 'node_modules/cesium/Build/Cesium/Workers'),
              to: 'Cesium/Workers',
            },
            {
              from: path.join(__dirname, 'node_modules/cesium/Build/Cesium/ThirdParty'),
              to: 'Cesium/ThirdParty',
            },
            {
              from: path.join(__dirname, 'node_modules/cesium/Build/Cesium/Assets'),
              to: 'Cesium/Assets',
            },
            {
              from: path.join(__dirname, 'node_modules/cesium/Build/Cesium/Widgets'),
              to: 'Cesium/Widgets',
            },
          ],
        }),
      );

      // Настройка для загрузки .wasm файлов
      webpackConfig.module.rules.push({
        test: /\.wasm$/,
        type: 'javascript/auto',
      });

      return webpackConfig;
    },
  },
};
