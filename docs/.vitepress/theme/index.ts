// https://vitepress.dev/guide/custom-theme
import DefaultTheme from 'vitepress/theme-without-fonts'
import { DefaultTheme as DefaultThemeConfig } from "vitepress";
import '@fortawesome/fontawesome-svg-core/styles.css'
import './styles/vars.css'
import './styles/fonts.css'
import './styles/navbar.css'
import './styles/style.css'

export interface LegitimooseThemeConfig extends DefaultThemeConfig.Config {
  lgtm: {
    server_ip: string,
    minecraft_version: string,
    links: {
      discord: string,
      youtube: string
    }
  }
}

export default DefaultTheme