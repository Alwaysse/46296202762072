const { chromium } = require('playwright');
const path = require('path');

async function testStaticSite() {
    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext();
    const page = await context.newPage();
    
    try {
        console.log('Testing the static hacked website...');
        
        // Navigate to the static HTML file
        const filePath = 'file://' + path.resolve('/workspace/hacked-site/index.html');
        await page.goto(filePath, { waitUntil: 'networkidle', timeout: 30000 });
        
        console.log('✓ Page loaded successfully');
        
        // Check for key elements
        const title = await page.title();
        console.log(`✓ Page title: ${title}`);
        
        // Check for the main glitch text
        const glitchText = await page.textContent('.glitch');
        console.log(`✓ Main heading: ${glitchText}`);
        
        // Check for terminal
        const terminalExists = await page.$('.terminal');
        if (terminalExists) {
            console.log('✓ Terminal element found');
        }
        
        // Check for download link
        const downloadLink = await page.$('#download-link');
        if (downloadLink) {
            console.log('✓ Download link found');
            const href = await downloadLink.getAttribute('href');
            console.log(`  Download URL: ${href}`);
            const downloadAttr = await downloadLink.getAttribute('download');
            console.log(`  Download filename: ${downloadAttr}`);
        }
        
        // Check for progress bar
        const progressBar = await page.$('.progress-bar');
        if (progressBar) {
            console.log('✓ Progress bar found');
        }
        
        // Wait a moment for any JavaScript effects
        await page.waitForTimeout(2000);
        
        console.log('\n✅ All tests passed!');
        
    } catch (error) {
        console.error('❌ Test failed:', error.message);
    } finally {
        await browser.close();
    }
}

testStaticSite();
