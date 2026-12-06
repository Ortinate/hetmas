export default {
  plugins: {
    tailwindcss: {},
    'postcss-preset-env': {
      stage: 2,
      autoprefixer: {
        flexbox: 'no-2009',
      },
      features: {
        'color-functional-notation': true,
        'hexadecimal-alpha-notation': true,
        'logical-properties-and-values': true,
        'opacity-percentage': true,
        'cascade-layers': false,
        'focus-visible-pseudo-class': false,
      },
    },
  },
};
