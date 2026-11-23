module.exports = {
  presets: ['module:@react-native/babel-preset'],
  env: {
    production: {
      plugins: [['transform-remove-console', { exclude: ['error', 'warn'] }]],
    },
  },
  // react-native-worklets/plugin must stay last.
  plugins: ['react-native-worklets/plugin'],
};
