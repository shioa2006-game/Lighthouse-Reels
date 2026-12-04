import tailwindcss from 'tailwindcss';
import {defineConfig} from 'vite';
import {viteStaticCopy} from 'vite-plugin-static-copy';

export default defineConfig({
  base: '/Lighthouse-Reels/',
  css: {
    postcss: {
      plugins: [tailwindcss({content: ['./project-files/**/*.{ts,tsx}']})],
    },
  },
  plugins: [
    viteStaticCopy({
      targets: [
        // The game loads background music by relative URL at runtime.
        {src: 'project-files/assets/audio/**/*', dest: '.', rename: {stripBase: 1}},
        {src: 'project-files/THIRD_PARTY_NOTICES.md', dest: '.', rename: {stripBase: 1}},
      ],
    }),
  ],
});
