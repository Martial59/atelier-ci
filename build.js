const fs = require('fs');

fs.rmSync('dist', { recursive: true, force: true });
fs.cpSync('src', 'dist', {
  recursive: true,
  filter: (file) => !file.endsWith('.test.js'),
});
console.log('Build OK');
