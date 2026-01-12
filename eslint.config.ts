import pluginVue from 'eslint-plugin-vue'
import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript'
import stylistic from '@stylistic/eslint-plugin'

// To allow more languages other than `ts` in `.vue` files, uncomment the following lines:
// import { configureVueProject } from '@vue/eslint-config-typescript'
// configureVueProject({ scriptLangs: ['ts', 'tsx'] })
// More info at https://github.com/vuejs/eslint-config-typescript/#advanced-setup

export default defineConfigWithVueTs(
  {
    name: 'app/files-to-lint',
    files: ['**/*.{ts,mts,tsx,vue}'],
  },

  {
    name: 'app/files-to-ignore',
    ignores: ['**/dist/**', '**/dist-ssr/**', '**/coverage/**'],
  },

  pluginVue.configs['flat/essential'],
  vueTsConfigs.recommended,

  {
    files: ['src/**/*.{ts,vue}'],
    plugins: {
      '@stylistic': stylistic,
    },
    rules: {
      'arrow-body-style': 'off',
      'no-return-assign': 'off',
      'no-unused-vars': 'off',
      'no-console': ['warn'],
      '@stylistic/comma-dangle': ['warn', 'always-multiline'],
      '@stylistic/no-multi-spaces': ['warn', { ignoreEOLComments: true }],
      '@stylistic/no-multiple-empty-lines': ['warn', { 'max': 1 }],
      '@stylistic/quotes': ['warn', 'single', { avoidEscape: true }],
      '@stylistic/semi': ['warn', 'never'],
      '@stylistic/indent': ['warn', 2],
      '@stylistic/no-trailing-spaces': ['warn'],
      '@stylistic/arrow-spacing': ['warn'],
      '@stylistic/array-bracket-spacing': ['warn'],
      '@stylistic/object-curly-spacing': ['warn', 'always'],
      '@stylistic/member-delimiter-style': ['warn', {
        "multiline": {
          "delimiter": "none",
        },
      }],
      '@stylistic/function-call-spacing': ['warn', 'never'],
      '@stylistic/comma-spacing': ['warn', { before: false, after: true }],
      '@stylistic/space-before-blocks': 'warn',
      '@stylistic/key-spacing': ['warn', { beforeColon: false, afterColon: true }],
      '@stylistic/arrow-parens': ['warn', 'always'],
      '@stylistic/template-curly-spacing': 'warn',
      '@stylistic/rest-spread-spacing': ['warn', 'never'],

      'vue/multi-word-component-names': 'off',
      'vue/no-multiple-template-root': 'off',
      'vue/html-indent': ['warn', 2],
      'vue/max-attributes-per-line': ['warn', {
        singleline: 2,
      }],
      'vue/html-self-closing': ['warn', {
        html: {
          void: 'always',
        },
      }],
      'vue/component-name-in-template-casing': ['warn', 'PascalCase'],
      'vue/first-attribute-linebreak': ['error', {
        singleline: 'beside',
        multiline: 'below',
      }],
      'vue/html-closing-bracket-newline': ['error', {
        singleline: 'never',
        multiline: 'always',
      }],
      'vue/no-spaces-around-equal-signs-in-attribute': ['error'],
      'vue/block-order': ['warn', {
        order: ['script', 'template', 'style']
      }],
    },
  },
)
