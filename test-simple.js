// Simple BuildProof App Test - No Playwright needed
const https = require('https');

console.log('====================================');
console.log(' BuildProof App Test');
console.log('====================================');
console.log('');

const url = 'https://build-proof-50v5wmtqg-nana-obengs-projects.vercel.app';

console.log('Testing:', url);
console.log('');

https.get(url, (res) => {
  console.log('Status Code:', res.statusCode);
  console.log('Headers:', JSON.stringify(res.headers, null, 2));
  
  let body = '';
  res.on('data', (chunk) => body += chunk);
  res.on('end', () => {
    console.log('');
    console.log('Page loaded successfully!');
    console.log('Content length:', body.length, 'characters');
    
    // Check for key elements
    const checks = [
      { name: 'Has HTML', test: body.includes('<html') },
      { name: 'Has Head', test: body.includes('<head') },
      { name: 'Has Body', test: body.includes('<body') },
      { name: 'Has Script tags', test: body.includes('<script') },
      { name: 'Has CSS links', test: body.includes('<link') },
      { name: 'Has BuildProof content', test: body.includes('BuildProof') || body.includes('buildproof') },
    ];
    
    console.log('');
    console.log('====================================');
    console.log(' Content Checks:');
    console.log('====================================');
    checks.forEach(check => {
      console.log((check.test ? '[PASS]' : '[FAIL]') + ' ' + check.name);
    });
    
    console.log('');
    console.log('====================================');
    console.log(' TEST COMPLETE!');
    console.log('====================================');
  });
}).on('error', (err) => {
  console.error('ERROR:', err.message);
});
