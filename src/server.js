// /server/server.js
const express = require('express');
const puppeteer = require('puppeteer');
const cors = require('cors');
const fs = require('fs'); // Node.js file system module
const path = require('path'); // Node.js path module

const app = express();
const port = 3001;

// Middleware
app.use(cors());
// Increase limit for potentially large HTML content with embedded CSS
app.use(express.json({ limit: '50mb' })); // Increased limit, adjust as needed

// Function to read and inline CSS
async function inlineCss(htmlContent, cssFilePath) {
    try {
        const cssPath = path.resolve(__dirname, cssFilePath); // Resolve the absolute path
        const css = await fs.promises.readFile(cssPath, 'utf-8');
        return `<style>${css}</style>${htmlContent}`;
    } catch (error) {
        console.error(`Error reading CSS file ${cssFilePath}:`, error);
        // If CSS fails to load, return HTML without it, or handle as an error
        return htmlContent;
    }
}

app.post('/generate-pdf', async (req, res) => {
    const { htmlContent, cssFileName } = req.body; // Receive HTML and CSS file name

    if (!htmlContent) {
        return res.status(400).send('HTML content is required.');
    }

    let browser;
    try {
        browser = await puppeteer.launch({
            // Consider adding headless: 'new' for newer Puppeteer versions
            // or headless: true for older ones. '--no-sandbox' is important for some environments.
            args: ['--no-sandbox', '--disable-setuid-sandbox'],
            headless: 'new', // Use 'new' for the newer headless mode
        });
        const page = await browser.newPage();

        // --- INLINE THE CSS ---
        // Assuming your CSS file is in the same directory as server.js for simplicity.
        // Adjust the path if your CSS is elsewhere relative to server.js.
        const fullHtmlWithCss = await inlineCss(htmlContent, `../src/${cssFileName}`);
        // --------------------

        await page.setContent(fullHtmlWithCss, { waitUntil: 'networkidle0' });

        const pdf = await page.pdf({
            format: 'A4',
            printBackground: true,
            margin: { top: '0', right: '0', bottom: '0', left: '0' } // Set all margins to 0
        });

        res.contentType('application/pdf');
        res.send(pdf);
    } catch (error) {
        console.error("Error generating PDF:", error);
        res.status(500).send('Error generating PDF.');
    } finally {
        if (browser) {
            await browser.close();
        }
    }
});

app.listen(port, () => {
    console.log(`PDF generator server listening on http://localhost:${port}`);
});