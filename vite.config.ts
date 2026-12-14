import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import fs from 'node:fs';
import path from 'node:path';

const MEDIA_DIRS = ['01_Hero_Video', '02_AI_Advertisements', '03_Video_Editing'];

function portfolioMediaPlugin(): Plugin {
  const rootDir = __dirname;

  function serveMediaFile(
    reqUrl: string | undefined,
    rangeHeader: string | undefined,
    res: import('node:http').ServerResponse,
    next: () => void,
  ) {
    if (!reqUrl || !reqUrl.startsWith('/media/')) {
      next();
      return;
    }

    const cleanUrl = decodeURIComponent(reqUrl.split('?')[0]);
    const relative = cleanUrl.replace(/^\/media\//, '');
    const topFolder = relative.split('/')[0];
    if (!MEDIA_DIRS.includes(topFolder)) {
      next();
      return;
    }

    const filePath = path.resolve(rootDir, relative);
    if (!filePath.startsWith(rootDir) || !fs.existsSync(filePath)) {
      res.statusCode = 404;
      res.end('Not found');
      return;
    }

    const stat = fs.statSync(filePath);
    if (!stat.isFile()) {
      next();
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType =
      ext === '.mp4'
        ? 'video/mp4'
        : ext === '.webm'
          ? 'video/webm'
          : ext === '.mov'
            ? 'video/quicktime'
            : 'application/octet-stream';

    if (rangeHeader) {
      const match = /bytes=(\d+)-(\d*)/.exec(rangeHeader);
      if (match) {
        const start = parseInt(match[1], 10);
        const end = match[2] ? Math.min(parseInt(match[2], 10), stat.size - 1) : stat.size - 1;
        if (start >= stat.size || start > end) {
          res.statusCode = 416;
          res.setHeader('Content-Range', `bytes */${stat.size}`);
          res.end();
          return;
        }
        const chunkSize = end - start + 1;
        res.statusCode = 206;
        res.setHeader('Content-Range', `bytes ${start}-${end}/${stat.size}`);
        res.setHeader('Accept-Ranges', 'bytes');
        res.setHeader('Content-Length', chunkSize);
        res.setHeader('Content-Type', contentType);
        fs.createReadStream(filePath, { start, end }).pipe(res);
        return;
      }
    }

    res.statusCode = 200;
    res.setHeader('Accept-Ranges', 'bytes');
    res.setHeader('Content-Length', stat.size);
    res.setHeader('Content-Type', contentType);
    fs.createReadStream(filePath).pipe(res);
  }

  return {
    name: 'portfolio-media-plugin',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        serveMediaFile(req.url, req.headers.range, res, next);
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        serveMediaFile(req.url, req.headers.range, res, next);
      });
    },
    closeBundle() {
      const distMedia = path.resolve(rootDir, 'dist', 'media');
      for (const dir of MEDIA_DIRS) {
        const src = path.resolve(rootDir, dir);
        const dest = path.resolve(distMedia, dir);
        if (fs.existsSync(src)) {
          fs.cpSync(src, dest, { recursive: true, force: true });
        }
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), portfolioMediaPlugin()],
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
  },
});
