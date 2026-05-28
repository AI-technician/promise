const https = require('https');
const fs = require('fs');

https.get('https://getupnote.com/share/notes/KZ0C6ILOO4eW8smmM4m7GvauUwE2/019e6da7-bdc1-7235-8cbc-97ab798ab27e', (res) => {
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  res.on('end', () => {
    fs.writeFileSync('page.html', data);
    console.log('Saved to page.html');
  });
}).on('error', (err) => {
  console.log('Error: ' + err.message);
});
