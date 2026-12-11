const fs = require('node:fs');
const path = require('node:path');
const read = name => fs.readFileSync(path.join(__dirname, name), 'utf8');
const html = server => read('index.template.html')
  .replace('/*MODE*/', () => `window.HUB_SERVER=${server};`)
  .replace('/*CORE*/', () => read('core.js'))
  .replace('/*APP*/', () => read('app.js'));
module.exports = html;
if (require.main === module) {
  const target = process.argv[2] || path.join(__dirname, 'public', 'index.html');
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, html(false));
  console.log('IGU Youth Hub: generated ' + path.relative(__dirname, target));
}
