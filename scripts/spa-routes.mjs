// Kopiert index.html für jede Route, damit Direktaufrufe wie /impressum
// auf GitHub Pages mit Status 200 ausgeliefert werden. 404.html fängt den Rest ab.
import { copyFileSync, mkdirSync } from 'node:fs'

const routes = ['leistungen', 'kontakt', 'impressum', 'datenschutz']
for (const r of routes) {
  mkdirSync(`dist/${r}`, { recursive: true })
  copyFileSync('dist/index.html', `dist/${r}/index.html`)
}
copyFileSync('dist/index.html', 'dist/404.html')
console.log(`SPA-Routen kopiert: ${routes.join(', ')} + 404.html`)
