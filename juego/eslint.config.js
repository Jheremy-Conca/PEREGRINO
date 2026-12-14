// Revisa que el código del juego no use nombres sin importar (no-undef) ni variables sin declarar.
export default [
  {
    files: ['game/**/*.js'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: { window: 'readonly', document: 'readonly', localStorage: 'readonly', navigator: 'readonly', console: 'readonly', setTimeout: 'readonly', setInterval: 'readonly', clearInterval: 'readonly', clearTimeout: 'readonly', AudioContext: 'readonly', Image: 'readonly', location: 'readonly' }
    },
    rules: { 'no-undef': 'error', 'no-const-assign': 'error', 'no-import-assign': 'error' }
  }
]
