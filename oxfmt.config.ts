/*******************************************************************************
 * @Author                : Robert Huang<56649783@qq.com>                      *
 * @CreatedDate           : 2026-07-16 11:08:41                                *
 * @LastEditors           : Robert Huang<56649783@qq.com>                      *
 * @LastEditDate          : 2026-10-01 12:46:46                                *
 * @CopyRight             : Dedienne Aerospace China Zhuhai                    *
 ******************************************************************************/
import { defineConfig } from 'oxfmt'

export default defineConfig({
  $schema: './node_modules/oxfmt/configuration_schema.json',

  ignorePatterns: ['**/node_modules/', '.quasar/', 'dist/', 'src-cordova/', 'src-capacitor/'],

  sortImports: {
    newlinesBetween: true,
    customGroups: [
      {
        groupName: 'vue-sfc',
        elementNamePattern: ['**/*.vue']
      }
    ],
    groups: [
      'builtin',
      { newlinesBetween: true },
      'external',
      { newlinesBetween: true },
      ['internal', 'subpath'],
      ['parent', 'sibling', 'index'],
      { newlinesBetween: true },
      'vue-sfc',
      'style',
      'unknown'
    ]
  },

  printWidth: 120,
  arrowParens: 'avoid',
  bracketSpacing: true,
  bracketSameLine: false,
  htmlWhitespaceSensitivity: 'strict',
  semi: false,
  singleQuote: true,
  quoteProps: 'as-needed',
  trailingComma: 'none',
  useTabs: false,
  vueIndentScriptAndStyle: false
})
