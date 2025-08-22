const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Configuración optimizada para desarrollo
config.resolver.assetExts.push('db');
config.resolver.assetExts.push('sqlite');

// Configuración para mejor rendimiento
config.transformer.minifierConfig = {
  keep_fnames: true,
  mangle: {
    keep_fnames: true,
  },
};

module.exports = config;
