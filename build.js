import { modules } from './modules.js'
import { pathToFileURL } from 'node:url'
import path from 'node:path'
const req = modules('client')
const { build } = await import(
  pathToFileURL(
    path.join(
      path.dirname(req.resolve('vite/package.json')),
      'dist/node/index.js',
    ),
  )
)
const css = (
  await req('postcss')([
    req('tailwindcss')({
      content: ['./src/*.jsx'],
      corePlugins: { preflight: false },
    }),
  ]).process('@tailwind utilities;', { from: undefined })
).css
await build({
  configFile: false,
  root: 'src',
  publicDir: '../public',
  resolve: {
    alias: [{find:'socket.io-client',replacement:path.resolve('runtime24/node_modules/socket.io-client/build/esm/index.js').replaceAll('\\','/')},...['react-dom/client', 'react', 'lucide-react'].map((n) => ({
      find: new RegExp('^' + n + '$'),
      replacement: (n === 'lucide-react'
        ? path.join(path.dirname(req.resolve(n)), '../esm/lucide-react.js')
        : req.resolve(n)
      ).replaceAll('\\', '/'),
    }))],
  },
  plugins: [
    {
      name: 'utilities',
      transform(code, id) {
        if (id.endsWith('style.css')) return code + '\n' + css
      },
      enforce: 'pre',
    },
  ],
  build: {
    cssCodeSplit:false,
    outDir: '../dist',
    emptyOutDir: false,
    assetsInlineLimit: 0,
    rollupOptions: {
      output: { entryFileNames: 'app.js', chunkFileNames:'[name].js', assetFileNames: asset=>asset.name?.endsWith('.css')?'index.css':'[name][extname]' },
    },
  },
})
