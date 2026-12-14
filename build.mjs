import {mkdirSync,readFileSync,writeFileSync} from 'node:fs'
const html = readFileSync('template.html','utf8')
  .replace('{{code}}', () => readFileSync('calc.mjs','utf8'))
  .replace('{{version}}', process.env.GITHUB_SHA || 'local')
mkdirSync('dist',{recursive:true})
writeFileSync('dist/index.html',html)
