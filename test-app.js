const { chromium } = require('playwright');

(async () => {
  console.log('Starting BuildProof app test...\n');
  
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();
  
  const results = [];
  
  // Track console errors
  const errors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') {
      errors.push(msg.text());
    }
  });
  
  try {
    // Test 1: Load homepage
    console.log('Test 1: Loading homepage...');
    await page.goto('https://build-proof-50v5wmtqg-nana-obengs-projects.vercel.app', { timeout: 30000 });
    await page.waitForLoadState('networkidle');
    console.log('  ✓ Homepage loaded\n');
    
    // Test 2: Check for main elements
    console.log('Test 2: Checking main UI elements...');
    const title = await page.title();
    console.log('  Page title:', title);
    
    // Test 3: Check navigation exists
    console.log('Test 3: Checking navigation...');
    const navItems = await page.$$('nav a, aside a, [role="navigation"] a');
    console.log('  Found', navItems.length, 'navigation links');
    
    // Test 4: Try clicking Dashboard link if exists
    console.log('Test 4: Testing Dashboard navigation...');
    const dashboardLink = await page.$('a[href*="dashboard"]');
    if (dashboardLink) {
      await dashboardLink.click();
      await page.waitForLoadState('networkidle');
      console.log('  ✓ Dashboard link clicked, URL:', page.url());
      await page.goBack();
    } else {
      console.log('  No dashboard link found on homepage');
    }
    
    // Test 5: Try Projects link
    console.log('Test 5: Testing Projects navigation...');
    const projectsLink = await page.$('a[href*="projects"]');
    if (projectsLink) {
      await projectsLink.click();
      await page.waitForLoadState('networkidle');
      console.log('  ✓ Projects link clicked, URL:', page.url());
      
      // Check if projects page has content
      const content = await page.textContent('body');
      if (content.includes('Project') || content.includes('project')) {
        console.log('  ✓ Projects page has content');
      }
      await page.goBack();
    } else {
      console.log('  No projects link found');
    }
    
    // Test 6: Check for buttons
    console.log('Test 6: Checking buttons...');
    const buttons = await page.$$('button');
    console.log('  Found', buttons.length, 'buttons on page');
    
    // Test 7: Try clicking a button
    if (buttons.length > 0) {
      const firstButton = buttons[0];
      const buttonText = await firstButton.textContent();
      console.log('  First button text:', buttonText?.trim());
    }
    
    // Test 8: Check for forms
    console.log('Test 7: Checking forms...');
    const forms = await page.$$('form');
    console.log('  Found', forms.length, 'forms on page');
    
    // Test 9: Try Sign In page
    console.log('Test 8: Testing Sign In page...');
    const signInLink = await page.$('a[href*="sign-in"]');
    if (signInLink) {
      await signInLink.click();
      await page.waitForLoadState('networkidle');
      console.log('  ✓ Sign In page loaded, URL:', page.url());
      await page.goBack();
    } else {
      console.log('  No sign-in link found');
    }
    
    // Test 9: Try Sign Up page
    console.log('Test 9: Testing Sign Up page...');
    const signUpLink = await page.$('a[href*="sign-up"]');
    if (signUpLink) {
      await signUpLink.click();
      await page.waitForLoadState('networkidle');
      console.log('  ✓ Sign Up page loaded, URL:', page.url());
      await page.goBack();
    } else {
      console.log('  No sign-up link found');
    }
    
    // Summary
    console.log('\n========== TEST SUMMARY ==========');
    console.log('Errors found:', errors.length);
    if (errors.length > 0) {
      console.log('\nConsole Errors:');
      errors.forEach((err, i) => console.log(`  ${i+1}. ${err}`));
    }
    
  } catch (error) {
    console.error('Test failed:', error.message);
  } finally {
    await browser.close();
    console.log('\nTest complete!');
  }
})();
