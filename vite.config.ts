import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
export default defineConfig({
  base: './',
  plugins: [react(), VitePWA({ registerType:'autoUpdate', manifest:{name:'Школьный навигатор',short_name:'Навигатор',start_url:'./',display:'standalone',background_color:'#f3f4f6',theme_color:'#111827',lang:'ru'}, workbox:{globPatterns:['**/*.{js,css,html,svg,png,ico}']} })]
});
