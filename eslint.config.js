import globals from 'globals'
import js from '@eslint/js'
import unicorn from 'eslint-plugin-unicorn'
import jsxA11y from 'eslint-plugin-jsx-a11y'
import regexp from 'eslint-plugin-regexp'
import sonarjs from 'eslint-plugin-sonarjs'
import promise from 'eslint-plugin-promise'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import vitest from '@vitest/eslint-plugin'
import testingLibrary from 'eslint-plugin-testing-library'
import { defineConfig } from 'eslint/config'
import tseslint from 'typescript-eslint'

export default defineConfig(
  { ignores: ['dist', 'src/components/ui', 'src/routeTree.gen.ts'] },

  // ─── Main config for all TS/TSX files ───
  {
    extends: [
      js.configs.recommended,
      ...tseslint.configs.strict,
      unicorn.configs['flat/recommended'],
      jsxA11y.flatConfigs.recommended,
      regexp.configs['flat/recommended'],
      sonarjs.configs.recommended,
      promise.configs['flat/recommended'],
    ],
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2023,
      globals: globals.browser,
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': 'off', // Hooks co-located with providers is intentional
      'no-console': 'error',
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          args: 'all',
          argsIgnorePattern: '^_',
          caughtErrors: 'all',
          caughtErrorsIgnorePattern: '^_',
          destructuredArrayIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          ignoreRestSiblings: true,
        },
      ],
      // Enforce type-only imports for TypeScript types
      '@typescript-eslint/consistent-type-imports': [
        'error',
        {
          prefer: 'type-imports',
          fixStyle: 'inline-type-imports',
          disallowTypeAnnotations: false,
        },
      ],
      // Prevent duplicate imports from the same module
      'no-duplicate-imports': 'error',

      // ─── Unicorn overrides ───
      'unicorn/prevent-abbreviations': 'off',
      'unicorn/no-null': 'off',
      'unicorn/filename-case': ['error', { cases: { kebabCase: true, camelCase: true } }],
      'unicorn/no-array-reduce': 'off',
      'unicorn/no-array-for-each': 'off',
      'unicorn/prefer-module': 'off',
      'unicorn/prefer-top-level-await': 'off',
      'unicorn/no-useless-undefined': 'off',
      'unicorn/switch-case-braces': 'off',
      'unicorn/no-negated-condition': 'off',
      'unicorn/no-nested-ternary': 'off',
      'unicorn/prefer-global-this': 'off',
      'unicorn/consistent-function-scoping': 'off',
      'unicorn/prefer-response-static-json': 'off',
      'unicorn/no-array-sort': 'off',

      // ─── SonarJS overrides ───
      'sonarjs/no-duplicate-string': 'off', // CSS classes and API paths repeat legitimately
      'sonarjs/cognitive-complexity': 'off', // Large React components legitimately exceed thresholds
      'sonarjs/todo-tag': 'off', // TODOs are fine during development
      'sonarjs/no-nested-conditional': 'off', // Nested ternaries used in JSX conditional rendering
      'sonarjs/redundant-type-aliases': 'off', // Type aliases improve readability even when simple
      'sonarjs/pseudo-random': 'off', // Math.random() is fine for temp IDs in a frontend CRM
      'sonarjs/no-nested-functions': 'off', // React components define handlers inside components
      'sonarjs/void-use': 'off', // Conflicts with common TS patterns
      'sonarjs/no-unused-vars': 'off', // Handled by @typescript-eslint/no-unused-vars

      // ─── jsx-a11y overrides ───
      'jsx-a11y/no-autofocus': 'off', // Intentional for inline-edit and modal focus

      // ─── typescript-eslint strict overrides ───
      '@typescript-eslint/no-non-null-assertion': 'off', // Used safely after null guards throughout codebase
      '@typescript-eslint/no-dynamic-delete': 'off', // Used in state management
    },
  },

  // ─── Test files: Vitest + Testing Library ───
  {
    files: ['**/*.test.{ts,tsx}', '**/*.spec.{ts,tsx}'],
    plugins: { vitest },
    rules: {
      ...vitest.configs.recommended.rules,
      'no-console': 'off', // Console in tests is fine for debugging
    },
  },
  {
    files: ['**/*.test.{ts,tsx}', '**/*.spec.{ts,tsx}'],
    ...testingLibrary.configs['flat/react'],
  },

  // ─── Supabase edge functions: allow console ───
  {
    files: ['supabase/functions/**/*.ts'],
    rules: {
      'no-console': 'off', // Edge functions need console for logging
    },
  }
)
