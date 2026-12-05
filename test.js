const fs=require('fs');
const html=fs.readFileSync('index.html','utf8');
if(!html.includes('<title>')){console.error('Missing title');process.exit(1);}
console.log('OK: site checks passed');
