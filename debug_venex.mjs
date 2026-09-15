// Ejecutar desde e:\PolTech con: node debug_venex.mjs
import * as cheerio from 'cheerio'

const BASE_URL = 'https://www.venex.com.ar'
const url = BASE_URL + '/componentes-de-pc/discos-solidos-ssd?limit=96&page=1'

const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' } })
const html = await res.text()
const $ = cheerio.load(html)

const links = $('a[href$=".html"]')
console.log('Links .html:', links.length)

let n = 0
links.each((i, el) => {
  if (n >= 2) return
  const href = $(el).attr('href')
  if (!href || !href.includes('/componentes-de-pc/')) return
  const contenedor = $(el).closest('div, li, article')
  const imgEl = contenedor.find('img').first()
  console.log('Prod', n+1, href.split('/').pop())
  console.log('  img src:', imgEl.attr('src'))
  console.log('  img data-src:', imgEl.attr('data-src'))
  console.log('  img class:', imgEl.attr('class'))
  console.log('  contenedor tag:', contenedor.prop('tagName'), '| class:', contenedor.attr('class')?.slice(0,60))
  n++
})

// Probar .product-box
const boxes = $('.product-box')
console.log('.product-box:', boxes.length)
boxes.slice(0,2).each((i, el) => {
  const img = $(el).find('img').first()
  const link = $(el).find('a[href$=".html"]').first()
  console.log('  box', i+1, 'img src:', img.attr('src'))
  console.log('  box', i+1, 'link:', link.attr('href')?.split('/').pop())
})
