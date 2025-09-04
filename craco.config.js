const webpack = require('webpack');

module.exports = {
  webpack: {
    configure: (webpackConfig) => {
      // Configuration des polyfills pour les modules Node.js
      webpackConfig.resolve.fallback = {
        "assert": require.resolve("assert/"),
        "buffer": require.resolve("buffer/"),
        "console": require.resolve("console-browserify"),
        "crypto": require.resolve("crypto-browserify"),
        "domain": require.resolve("domain-browser"),
        "http": require.resolve("stream-http"),
        "https": require.resolve("https-browserify"),
        "os": require.resolve("os-browserify/browser"),
        "path": require.resolve("path-browserify"),
        "stream": require.resolve("stream-browserify"),
        "url": require.resolve("url/"),
        "util": require.resolve("util/"),
        "vm": require.resolve("vm-browserify"),
        "zlib": require.resolve("browserify-zlib"),
        
        // Modules sans polyfills disponibles (désactivés)
        "fs": false,
        "net": false,
        "tls": false,
        "child_process": false,
        "worker_threads": false,
        "perf_hooks": false,
        "diagnostics_channel": false,
        "stream/web": false,
        "util/types": false,
        "module": false,
        "async_hooks": false,
        "original-fs": false,
        "http2": false,
      };
      
      // Plugins pour fournir Buffer et process globalement
      webpackConfig.plugins = [
        ...webpackConfig.plugins,
        new webpack.ProvidePlugin({
          Buffer: ['buffer', 'Buffer'],
          process: 'process/browser.js', // ✅ Ajout de .js
        }),
      ];
      
      // Configuration pour les modules ESM
      webpackConfig.resolve.extensionAlias = {
        '.js': ['.js', '.ts', '.tsx'],
      };
      
      // Ignorer les warnings
      webpackConfig.ignoreWarnings = [
        /Failed to parse source map/,
        /Critical dependency: the request of a dependency is an expression/,
        /Module not found: Error: Can't resolve/,
      ];
      
      return webpackConfig;
    },
  },
};