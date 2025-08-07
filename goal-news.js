/**
 * Goal.com News Scraper
 * 
 * This script scrapes news titles and links from Goal.com's news section
 * using Playwright for browser automation.
 */

const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

// Configuration
const CONFIG = {
    url: 'https://www.goal.com/en-us/news',
    selectors: {
        title: 'h3.title',
        link: 'a[data-testid="card-title-url"]'
    },
    outputFile: 'titles.json'
};

/**
 * Main scraping function that fetches news from Goal.com
 * @returns {Promise<void>}
 */
async function scrapeGoalNews() {
    let browser;
    try {
        browser = await chromium.launch({
            headless: true,
        });
        const page = await browser.newPage();
        try {
            console.log('Navigating to Goal.com news page...');
            await page.goto(CONFIG.url, {
                waitUntil: 'networkidle',
                timeout: 30000
            });
            console.log('Page loaded successfully.');

            // Wait for content to be available
            await page.waitForSelector(CONFIG.selectors.link, { timeout: 10000 });
            
            const allTitles = await page.$$(CONFIG.selectors.link);
            if (allTitles.length === 0) {
                console.log('No titles were found.');
            } else {
                let titles = [];
                for (const element of allTitles) {
                    const title = await element.textContent(CONFIG.selectors.title);
                    const link = await element.getAttribute('href');
                    
                    if (title && link) {
                        titles.push({
                            title: title.trim(),
                            link: new URL(link.trim(), 'https://goal.com').toString(),
                            scrapedAt: new Date().toISOString()
                        });
                    }
                }
                
                if (titles.length > 0) {
                    // Create output directory if it doesn't exist
                    const outputPath = path.resolve(CONFIG.outputFile);
                    console.log(`Total titles scraped: ${titles.length}`);
                    
                    fs.writeFileSync(outputPath, JSON.stringify(titles, null, 2));
                    console.log(`Titles saved to ${CONFIG.outputFile}`);
                } else {
                    console.warn('No valid titles were found to save.');
                }
            }
        } catch (error) {
            console.error('An error occurred during scraping:', error);
            if (browser) {
                const errorPage = await browser.newPage();
                const screenshotPath = 'error_screenshot.png';
                await errorPage.screenshot({ 
                    path: screenshotPath,
                    fullPage: true 
                });
                console.log(`Error screenshot saved as ${screenshotPath}`);
                await errorPage.close();
            }
            throw error; // Re-throw to be caught by the outer try-catch
        }
    } catch (err) {
        console.error('Fatal error:', err);
        process.exit(1);
    } finally {
        if (browser) {
            await browser.close();
            console.log('Browser closed.');
        }
    }
}

// Run the scraper
scrapeGoalNews().catch(error => {
    console.error('Unhandled error:', error);
    process.exit(1);
});