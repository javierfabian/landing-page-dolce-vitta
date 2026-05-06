const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');
const match = html.match(/<script>([\s\S]*)<\/script>/i);
if (!match) {
  console.error('No <script> tag found');
  process.exit(1);
}
const script = match[1];
try {
  new Function(script);
  console.log('Script parses OK');
} catch (e) {
  console.error('Syntax error:', e.message);
  process.exit(1);
}
