# Goal.com News Scraper

A professional web scraping tool built with Playwright that automatically fetches and aggregates the latest news articles from Goal.com's news section. This tool demonstrates modern web automation techniques while respecting the target website's structure.

## Features

- Automated news article extraction from Goal.com
- Headless browser automation using Playwright
- Structured JSON output with article titles and links
- Timestamps for each scraped article
- Robust error handling with screenshot capture
- Clean and maintainable code structure

## Technical Stack

- **Runtime**: Node.js
- **Automation**: Playwright
- **Output Format**: JSON
- **Error Handling**: Automated error screenshots
- **Architecture**: Modular JavaScript with async/await

## Installation

```bash
# Clone the repository
git clone [repository-url]

# Install dependencies
npm install
```

## Usage

```bash
# Run the scraper
npm start
```

The script will:
1. Launch a headless browser
2. Navigate to Goal.com's news section
3. Extract article titles and links
4. Save the results in `titles.json`

## Output Structure

The scraped data is saved in JSON format with the following structure:

```json
{
  "title": "Article Title",
  "link": "https://goal.com/article-url",
  "scrapedAt": "2025-08-07T06:54:12.513Z"
}
```

## Error Handling

The scraper includes comprehensive error handling:
- Automatic screenshot capture on errors
- Detailed error logging
- Proper resource cleanup
- Timeout handling for network requests

## Dependencies

- `playwright`: For browser automation
- `@playwright/test`: For testing capabilities
- `@types/node`: For TypeScript definitions

## Best Practices

This project follows several best practices:
- Configurable selectors and URLs
- Proper resource management
- Detailed logging
- Error documentation
- Clean code structure

## Configuration

Key parameters can be modified in the `CONFIG` object:
- News page URL
- CSS selectors
- Output file path
- Timeout values

## License

ISC

## Author

Amirreza Nouri

---

**Note**: This tool is for educational purposes and should be used in accordance with Goal.com's terms of service and robots.txt policies.
