import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist', 'yarn.lock', 'package-lock.json', 'node_modules']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs['recommended-latest'],
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    rules: {
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
      '@typescript-eslint/consistent-type-definitions': ['error', 'type'],
      '@typescript-eslint/explicit-function-return-type': [
        'error',
        {
          allowExpressions: false, // Sigue exigiendo tipo en las expresiones de función normales
          allowTypedFunctionExpressions: true, // Ignora funciones tipadas explícitamente, como React.FC
          allowHigherOrderFunctions: true, // Permite funciones que retornan otras funciones
        },
      ],
      '@typescript-eslint/no-unused-vars': ['error'],
      'max-lines-per-function': ['error', 300],
    },
  },
])
