// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  build: {
    assets: 'static'
  },
  //Deploy normal project
  base: '/project-307/',
  site: 'https://dominicnikolai.github.io/project-307/'


  //Localhost
  // site: 'http://localhost:4321/'
});
