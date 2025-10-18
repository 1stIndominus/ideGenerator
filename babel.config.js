module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['.'],
        alias: {
          '@features': './src/features',
          '@hooks': './src/hooks',
          '@navigation': './src/navigation',
          '@types': './src/types',
          '@constants': './src/constants',
          '@assets': './src/assets',
          '@components': './src/components',
          '@src': './src',
        },
      },
    ],
  ],
};
