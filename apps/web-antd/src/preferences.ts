import { defineOverridesPreferences } from '@vben/preferences';

/**
 * @description 项目配置文件
 * 只需要覆盖项目中的一部分配置，不需要的配置不用覆盖，会自动使用默认配置
 * !!! 更改配置后请清空缓存，否则可能不生效
 */
export const overridesPreferences = defineOverridesPreferences({
  // overrides
  app: {
    accessMode: 'backend',
    enableRefreshToken: false,
    name: import.meta.env.VITE_APP_TITLE,
  },
  logo: {
    enable: true,
    source: '/logo.png',
  },
  theme: {
    mode: 'light',
    builtinType: 'default',
    colorPrimary: 'hsl(215 100% 54%)',
    semiDarkSidebar: false,
    radius: '0.375',
  },
  widget: {
    themeToggle: false,
    languageToggle: false,
  },
  footer: {
    enable: false,
  },
  tabbar: {
    persist: false,
  },
});

