const fs = require('node:fs');
const path = require('node:path');
const source = path.join(__dirname, 'index.html');
const output = path.join(__dirname, 'public');
const html = fs.readFileSync(source, 'utf8');
if (!html.includes('YouthCore') || !html.includes('id="app"')) {
  throw new Error('index.html is not the complete IGU Youth Hub application.');
}
fs.mkdirSync(output, { recursive: true });
fs.writeFileSync(path.join(output, 'index.html'), html, 'utf8');
console.log('IGU Youth Hub: public/index.html generated (' + Buffer.byteLength(html, 'utf8') + ' bytes)');
