import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const html = readFileSync('dist/index.html','utf8')
assert.ok(html.includes(process.env.GITHUB_SHA || 'local'))
assert.ok(!html.includes('{{'))
const code = html.match(/<script type="module">([\s\S]+?)<\/script>/)[1]
const out = {}
const inputs = [{valueAsNumber:8},{valueAsNumber:750}]
let refresh
globalThis.document = {
  querySelector: () => out, querySelectorAll: () => inputs,
  addEventListener: (_,fn) => {refresh = fn}
}
await import('data:text/javascript,'+encodeURIComponent(code))
assert.equal(out.textContent.replace(/\s/g,''),'6000,00₽')
inputs[0].valueAsNumber = 2
refresh()
assert.equal(out.textContent.replace(/\s/g,''),'1500,00₽')
console.log('OK: 6000 -> 1500 RUB')
