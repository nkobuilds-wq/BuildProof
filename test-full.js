// Comprehensive BuildProof App Tester
const https = require('https');
const url = 'https://build-proof-50v5wmtqg-nana-obengs-projects.vercel.app';

console.log('====================================');
console.log(' BuildProof - Full Feature Test');
console.log('====================================');
console.log('');

let testResults = {
  passed: 0,
  failed: 0,
  errors: []
};

function logPass(test) {
  console.log('[PASS] ' + test);
  testResults.passed++;
}

function logFail(test, reason) {
  console.log('[FAIL] ' + test + ' - ' + reason);
  testResults.failed++;
  testResults.errors.push({ test, reason });
}

function findLinks(html) {
  const linkRegex = /href=["']([^"']+)["']/g;
  const links = [];
  let match;
  while ((match = linkRegex.exec(html)) !== null) {
    if (!match[1].startsWith('#') && !match[1].startsWith('javascript')) {
      links.push(match[1]);
    }
  }
  return [...new Set(links)];
}

function findButtons(html) {
  const buttonRegex = /<button[^>]*>([^<]*)<\/button>/gi;
  const buttons = [];
  let match;
  while ((match = buttonRegex.exec(html)) !== null) {
    buttons.push(match[1].trim());
  }
  return [...new Set(buttons)];
}

function findAnchorButtons(html) {
  const anchorRegex = /<a[^>]*class=["'][^"']*btn[^"']*["'][^>]*>([^<]*)<\/a>/gi;
  const buttons = [];
  let match;
  while ((match = anchorRegex.exec(html)) !== null) {
    buttons.push(match[1].trim());
  }
  return [...new Set(buttons)];
}

function findForms(html) {
  const formRegex = /<form[^>]*>/gi;
  return html.match(formRegex) || [];
}

function findInputs(html) {
  const inputRegex = /<input[^>]*>/gi;
  return html.match(inputRegex) || [];
}

function findNavLinks(html) {
  const navRegex = /<nav[^>]*>([\s\S]*?)<\/nav>/gi;
  const navHtml = html.match(navRegex);
  if (navHtml) {
    return findLinks(navHtml.join(''));
  }
  return [];
}

function findImages(html) {
  const imgRegex = /<img[^>]*>/gi;
  return html.match(imgRegex) || [];
}

function findIframes(html) {
  const iframeRegex = /<iframe[^>]*>/gi;
  return html.match(iframeRegex) || [];
}

// Start testing
console.log('Fetching app content...\n');

https.get(url, (res) => {
  let html = '';
  
  res.on('data', chunk => html += chunk);
  
  res.on('end', () => {
    console.log('Status:', res.statusCode);
    console.log('Content Length:', html.length, 'characters\n');
    
    // Test 1: Basic HTML Structure
    console.log('====================================');
    console.log(' Testing Basic Structure');
    console.log('====================================');
    
    if (html.includes('<!DOCTYPE html>') || html.includes('<!doctype html>')) {
      logPass('Valid HTML doctype');
    } else {
      logFail('HTML doctype', 'Missing doctype');
    }
    
    if (html.includes('<html')) {
      logPass('HTML tag present');
    }
    
    if (html.includes('<head')) {
      logPass('Head section present');
    }
    
    if (html.includes('<body')) {
      logPass('Body section present');
    }
    
    if (html.includes('BuildProof') || html.includes('buildproof')) {
      logPass('App name "BuildProof" found in content');
    }
    
    // Test 2: Meta tags and SEO
    console.log('\n====================================');
    console.log(' Testing Meta Tags & SEO');
    console.log('====================================');
    
    if (html.includes('<title')) {
      const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
      if (titleMatch) {
        logPass('Page title: "' + titleMatch[1].trim() + '"');
      }
    } else {
      logFail('Page title', 'Missing title tag');
    }
    
    if (html.includes('viewport')) {
      logPass('Viewport meta tag present');
    } else {
      logFail('Viewport meta', 'Missing viewport tag');
    }
    
    // Test 3: Navigation
    console.log('\n====================================');
    console.log(' Testing Navigation');
    console.log('====================================');
    
    const navLinks = findNavLinks(html);
    if (navLinks.length > 0) {
      logPass('Navigation found with ' + navLinks.length + ' links');
      navLinks.slice(0, 10).forEach((link, i) => {
        console.log('  Nav Link ' + (i + 1) + ':', link);
      });
    } else {
      logFail('Navigation links', 'No navigation found');
    }
    
    // Test 4: All Links
    console.log('\n====================================');
    console.log(' Testing All Links');
    console.log('====================================');
    
    const allLinks = findLinks(html);
    if (allLinks.length > 0) {
      logPass('Found ' + allLinks.length + ' links on page');
      console.log('\nSample links:');
      allLinks.slice(0, 15).forEach((link, i) => {
        console.log('  ' + (i + 1) + '.', link);
      });
    } else {
      logFail('Links', 'No links found');
    }
    
    // Test 5: Buttons
    console.log('\n====================================');
    console.log(' Testing Buttons');
    console.log('====================================');
    
    const buttons = findButtons(html);
    const anchorButtons = findAnchorButtons(html);
    const allButtons = [...buttons, ...anchorButtons];
    
    if (allButtons.length > 0) {
      logPass('Found ' + allButtons.length + ' buttons');
      console.log('\nButton labels:');
      allButtons.slice(0, 20).forEach((btn, i) => {
        if (btn) console.log('  ' + (i + 1) + '.', btn || '[Button with no text]');
      });
    } else {
      logFail('Buttons', 'No buttons found');
    }
    
    // Test 6: Forms
    console.log('\n====================================');
    console.log(' Testing Forms');
    console.log('====================================');
    
    const forms = findForms(html);
    if (forms.length > 0) {
      logPass('Found ' + forms.length + ' form(s)');
      console.log('\nForm details:');
      forms.forEach((form, i) => {
        console.log('  Form ' + (i + 1) + ':', form.substring(0, 100));
      });
    } else {
      logFail('Forms', 'No forms found');
    }
    
    // Test 7: Form Inputs
    console.log('\n====================================');
    console.log(' Testing Form Inputs');
    console.log('====================================');
    
    const inputs = findInputs(html);
    if (inputs.length > 0) {
      logPass('Found ' + inputs.length + ' input field(s)');
      console.log('\nInput types:');
      const inputTypes = inputs.map(inp => {
        const type = inp.match(/type=["']([^"']+)["']/i);
        const name = inp.match(/name=["']([^"']+)["']/i);
        const placeholder = inp.match(/placeholder=["']([^"']+)["']/i);
        return {
          type: type ? type[1] : 'text',
          name: name ? name[1] : 'unnamed',
          placeholder: placeholder ? placeholder[1] : ''
        };
      });
      inputTypes.forEach((inp, i) => {
        console.log('  ' + (i + 1) + '. type=' + inp.type + ', name=' + inp.name + (inp.placeholder ? ', placeholder="' + inp.placeholder + '"' : ''));
      });
    } else {
      logFail('Form inputs', 'No input fields found');
    }
    
    // Test 8: Images
    console.log('\n====================================');
    console.log(' Testing Images');
    console.log('====================================');
    
    const images = findImages(html);
    if (images.length > 0) {
      logPass('Found ' + images.length + ' image(s)');
      images.slice(0, 5).forEach((img, i) => {
        const src = img.match(/src=["']([^"']+)["']/i);
        const alt = img.match(/alt=["']([^"']+)["']/i);
        console.log('  ' + (i + 1) + '. src=' + (src ? src[1] : 'missing') + (alt ? ', alt=' + alt[1] : ''));
      });
    } else {
      logFail('Images', 'No images found');
    }
    
    // Test 9: CSS and Styling
    console.log('\n====================================');
    console.log(' Testing CSS & Styling');
    console.log('====================================');
    
    if (html.includes('stylesheet') || html.includes('.css')) {
      logPass('CSS stylesheets linked');
    } else {
      logFail('CSS stylesheets', 'No external CSS found');
    }
    
    // Test 10: JavaScript
    console.log('\n====================================');
    console.log(' Testing JavaScript');
    console.log('====================================');
    
    if (html.includes('<script')) {
      const scriptMatches = html.match(/<script[^>]*>/gi);
      logPass('JavaScript found (' + scriptMatches.length + ' script tags)');
    } else {
      logFail('JavaScript', 'No script tags found');
    }
    
    // Test 11: Check for React/Next.js
    console.log('\n====================================');
    console.log(' Testing Framework');
    console.log('====================================');
    
    if (html.includes('_next') || html.includes('__NEXT_DATA')) {
      logPass('Next.js framework detected');
    } else if (html.includes('react')) {
      logPass('React framework detected');
    } else {
      logFail('Framework detection', 'Could not detect Next.js/React');
    }
    
    // Test 12: Content Quality
    console.log('\n====================================');
    console.log(' Testing Content Quality');
    console.log('====================================');
    
    const textContent = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    if (textContent.length > 100) {
      logPass('Page has substantial content (' + textContent.length + ' chars)');
    } else {
      logFail('Page content', 'Page seems to have minimal content');
    }
    
    if (textContent.includes('Dashboard') || textContent.includes('dashboard')) {
      logPass('Dashboard content found');
    }
    
    if (textContent.includes('Project') || textContent.includes('project')) {
      logPass('Project content found');
    }
    
    // Summary
    console.log('\n====================================');
    console.log(' TEST SUMMARY');
    console.log('====================================');
    console.log('Passed:', testResults.passed);
    console.log('Failed:', testResults.failed);
    
    if (testResults.errors.length > 0) {
      console.log('\nFailed Tests:');
      testResults.errors.forEach((err, i) => {
        console.log('  ' + (i + 1) + '. ' + err.test);
        console.log('     Reason: ' + err.reason);
      });
    }
    
    console.log('\n====================================');
    console.log(' NEXT STEPS');
    console.log('====================================');
    console.log('1. Review failed tests above');
    console.log('2. Tell me which features need fixing');
    console.log('3. I will update the code and push to GitHub');
    console.log('4. Vercel will auto-deploy the fixes');
    console.log('====================================');
    
  });
}).on('error', (err) => {
  console.error('ERROR connecting to app:', err.message);
});