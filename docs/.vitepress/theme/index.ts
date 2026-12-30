// https://vitepress.dev/guide/custom-theme
import DefaultTheme from 'vitepress/theme-without-fonts'
import { type Theme, DefaultTheme as DefaultThemeConfig } from "vitepress";
import '@fortawesome/fontawesome-svg-core/styles.css'
import './styles/vars.css'
import './styles/fonts.css'
import './styles/navbar.css'
import './styles/style.css'
import FM2 from "#components/ranks/FM2.vue";
import AM from "#components/ranks/AM.vue";
import FM from "#components/ranks/FM.vue";
import XM from "#components/ranks/XM.vue";
import ExternalLink from "#components/ExternalLink.vue";
import Copyable from "#components/Copyable.vue";

export interface LegitimooseThemeConfig extends DefaultThemeConfig.Config {
  lgtm: {
    server_ip: string,
    minecraft_version: string,
    links: {
      discord: string,
      youtube: string
      store_ranks: string,
      minimessage: string,
    }
  }
}

export type LinkPreviewFrontmatterOverrides = {
  title?: string,
  description?: string,
  thumbnail?: { url: string, alt: string },
  override_tags?: boolean
}

export default {
  extends: DefaultTheme,

  enhanceApp({ app }) {
    // Globally available components
    app.component('AM', AM)
    app.component('FM', FM)
    app.component('FM2', FM2)
    app.component('XM', XM)

    app.component('ExternalLink', ExternalLink)

    app.component('Copyable', Copyable)
  }
} satisfies Theme
