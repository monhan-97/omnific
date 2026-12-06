import { existsSync } from 'node:fs';
import path from 'node:path';

import js from '@eslint/js';
import tsEslintPlugin from '@typescript-eslint/eslint-plugin';
import tsParser from '@typescript-eslint/parser';
import eslintConfigPrettier from 'eslint-config-prettier';
import { defineConfig, globalIgnores, includeIgnoreFile } from 'eslint/config';
import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript';
import { createNodeResolver, flatConfigs as importXFlatConfigs } from 'eslint-plugin-import-x';
import eslintPluginUnicorn from 'eslint-plugin-unicorn';
import globals from 'globals';

const sourceFiles = ['**/*.{js,jsx,ts,tsx}'];

const typeScriptFiles = ['**/*.{ts,tsx}'];

const defaultIgnores = [
  '.vscode/',
  '.idea/',
  '.git/',
  '.yarn/',
  '.next/',
  '.husky/',
  '.local/',
  'tmp/',
  'bin/',
  'dist/',
  'node_modules/',
  '**/*.md',
  '**/*.woff',
  '**/*.ttf',
];

/**
 * Prefer `.gitignore` in `process.cwd()`; fall back to defaults when missing or empty.
 *
 * @returns {import('eslint/config').ConfigObject}
 */
function createIgnoreConfig() {
  const gitignorePath = path.join(process.cwd(), '.gitignore');

  if (existsSync(gitignorePath)) {
    /**
      @type {import('eslint/config').ConfigObject}
    */
    const { ignores, name } = includeIgnoreFile(gitignorePath, { gitignoreResolution: true });

    if (ignores?.length) {
      // `extends` forbids `basePath`; keep converted patterns only
      return globalIgnores(ignores, name);
    }
  }

  return globalIgnores(defaultIgnores);
}

const ignoreConfig = createIgnoreConfig();

const commonConfig = {
  files: sourceFiles,
  plugins: {
    unicorn: eslintPluginUnicorn,
  },
  languageOptions: {
    globals: { ...globals.node, ...globals.browser },
  },
  rules: {
    'array-callback-return': 'error',
    eqeqeq: ['error', 'smart'],
    'no-caller': 'error',
    'no-eval': 'error',
    'no-extend-native': 'error',
    'no-extra-bind': 'error',
    'no-extra-label': 'error',
    'no-implied-eval': 'error',
    'no-iterator': 'error',
    'no-label-var': 'error',
    'no-labels': ['error', { allowLoop: true, allowSwitch: false }],
    'no-lone-blocks': 'error',
    'no-loop-func': 'error',
    'no-mixed-operators': [
      'error',
      {
        groups: [
          ['&', '|', '^', '~', '<<', '>>', '>>>'],
          ['==', '!=', '===', '!==', '>', '>=', '<', '<='],
          ['&&', '||'],
          ['in', 'instanceof'],
        ],
        allowSamePrecedence: false,
      },
    ],
    'no-multi-str': 'error',
    'no-new-func': 'error',
    'no-new-wrappers': 'error',
    'no-octal-escape': 'error',
    'no-restricted-syntax': ['error', 'WithStatement'],
    'no-script-url': 'error',
    'no-self-compare': 'error',
    'no-sequences': 'error',
    'no-template-curly-in-string': 'error',
    'no-throw-literal': 'error',
    'no-unused-expressions': 'error',
    'no-use-before-define': [
      'error',
      {
        functions: false,
        classes: false,
        variables: false,
      },
    ],
    'no-useless-computed-key': 'error',
    'no-useless-concat': 'error',
    'no-useless-rename': 'error',
    strict: ['error', 'never'],
    'import-x/first': 'error',
    'import-x/no-amd': 'error',
    'import-x/no-anonymous-default-export': ['error', { allowObject: true }],
    'import-x/no-webpack-loader-syntax': 'error',
    'import-x/order': [
      'error',
      {
        groups: ['builtin', 'external', 'internal', 'sibling', 'parent', 'index', 'unknown'],
        'newlines-between': 'always',
      },
    ],
    'import-x/no-unresolved': [
      'error',
      {
        commonjs: true,
        caseSensitiveStrict: true,
        amd: true,
        includeTypes: true,
      },
    ],
    'import-x/no-cycle': ['warn', { includeTypes: true }],
    'import-x/no-self-import': 'error',
    'import-x/no-self-package-import': [
      'error',
      {
        // examples / stories / docs intentionally exercise public package exports
        allowInFiles: ['**/examples/**', '**/__stories__/**', '**/docs/**'],
      },
    ],
    'import-x/default': 'off',
    'import-x/no-extraneous-dependencies': 'off',
    'import-x/no-rename-default': 'off',
    'preserve-caught-error': 'off',
    ...eslintPluginUnicorn.configs.recommended.rules,
    'unicorn/consistent-boolean-name': 'off',
    'unicorn/single-line-block-comment-style': 'off',
    'unicorn/no-asterisk-prefix-in-documentation-comments': 'off',
    'unicorn/no-null': 'off',
    'unicorn/no-array-reduce': 'warn',
    'unicorn/no-for-loop': 'warn',
    'unicorn/no-array-sort': 'off',
    'unicorn/consistent-class-member-order': 'off',
    'unicorn/filename-case': 'off',
    'unicorn/no-declarations-before-early-exit': 'warn',
    'unicorn/no-this-outside-of-class': 'off',
    'unicorn/no-unnecessary-global-this': 'off',
    'unicorn/no-unreadable-new-expression': 'off',
    'unicorn/no-unsafe-property-key': 'off',
    'unicorn/prefer-await': 'off',
    'unicorn/prefer-minimal-ternary': 'off',
    'unicorn/prefer-private-class-fields': 'off',
    'unicorn/prefer-smaller-scope': 'off',
    'unicorn/no-unnecessary-boolean-comparison': 'error',
    'unicorn/name-replacements': 'off',
    'sort-imports': ['error', { ignoreDeclarationSort: true }],
  },
};

/**
 @type {import('eslint').Linter.Config[]}
*/
const typeScriptRecommendedConfigs = tsEslintPlugin.configs['flat/recommended'].map(config => ({
  ...config,
  files: typeScriptFiles,
}));

const typeScriptConfig = {
  files: typeScriptFiles,
  settings: {
    'import-x/parsers-next': [
      {
        parser: tsParser,
        extensions: ['.ts', '.tsx', '.mts', '.cts'],
      },
    ],
    'import-x/resolver-next': [
      createTypeScriptImportResolver({ alwaysTryTypes: true }),
      createNodeResolver(),
    ],
  },
  rules: {
    '@typescript-eslint/no-empty-object-type': 'off',
    '@typescript-eslint/no-explicit-any': 'off',
    '@typescript-eslint/no-unused-vars': [
      'error',
      {
        args: 'none',
        ignoreRestSiblings: true,
      },
    ],
    '@typescript-eslint/no-unused-expressions': [
      'error',
      {
        allowShortCircuit: true,
        allowTernary: true,
        allowTaggedTemplates: true,
      },
    ],
    '@typescript-eslint/consistent-type-assertions': 'warn',
    '@typescript-eslint/consistent-type-imports': 'error',
  },
};

const config = defineConfig([
  ignoreConfig,
  { ...js.configs.recommended, files: sourceFiles },
  importXFlatConfigs.warnings,
  importXFlatConfigs.errors,
  importXFlatConfigs.typescript,
  commonConfig,
  ...typeScriptRecommendedConfigs,
  typeScriptConfig,
  eslintConfigPrettier,
]);

export default config;
