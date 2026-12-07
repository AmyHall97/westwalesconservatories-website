import { defineConfig } from 'vite';
import { resolve } from 'node:path';

// Clean URLs for dev + preview (Bolt preview included).
// In production Cloudflare's html_handling "auto-trailing-slash" does this.
const rewrites = {
  '/thank-you': '/thank-you.html',
  '/thankyou': '/thank-you.html',
  '/price-guide': '/price-guide.html',
};

function cleanUrls() {
  const handler = (req, _res, next) => {
    const [path, query] = req.url.split('?');
    const key = path.length > 1 ? path.replace(/\/$/, '') : path;
    if (rewrites[key]) req.url = rewrites[key] + (query ? `?${query}` : '');
    next();
  };
  return {
    name: 'clean-urls',
    configureServer(server) { server.middlewares.use(handler); },
    configurePreviewServer(server) { server.middlewares.use(handler); },
  };
}

export default defineConfig({
  plugins: [cleanUrls()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        'thank-you': resolve(__dirname, 'thank-you.html'),
        thankyou: resolve(__dirname, 'thankyou.html'),
        'price-guide': resolve(__dirname, 'price-guide.html'),
        404: resolve(__dirname, '404.html'),
      },
    },
  },
});
