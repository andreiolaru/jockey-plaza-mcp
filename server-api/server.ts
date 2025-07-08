import * as path from 'path';
import { pathToFileURL } from 'url';
import { HeadlessBrowser } from './headless-browser';
import express, { Request, Response } from 'express';
import cors from 'cors';

interface PlainObject {
    id: number;
    text: string;
}

class BrowserInstanceManager {
    public browser = new HeadlessBrowser();

    public async initialize() {
        await this.browser.launch("");
    }

    public async getList(from: string, to: string): Promise<PlainObject[]> {
        var query = `#/directions?to=${to}&from=${from}&textDirectionsVisible=true`;
        const htmlFilePath = path.resolve(__dirname, 'test.html');
        const fileUrl = pathToFileURL(htmlFilePath).toString() + query;

        try {
            const startTime = Date.now();
            const logWithTime = (msg: string, ...args: any[]) => {
                const now = Date.now();
                const elapsed = now - startTime;
                console.log(`[+${elapsed}ms] ${msg}`, ...args);
            };

            logWithTime('Opening local HTML file...');
            await this.browser.navigate(fileUrl);

            // Instead of using the general waitForFunction, use the targeted shadow DOM wait
            logWithTime('Waiting for shadow DOM...');
            var list = await this.browser.getListOfElements();

            return list.map((item, index) => ({
                id: index + 1,
                text: item
            }));

        } catch (error) {
            console.error('Error:', error);

            await this.browser.close();
            this.browser = new HeadlessBrowser();

            console.log('Browser closed due to error.');
        }
        // Return an empty array if an error occurred
        return [];
    }
}

const browserInstance = new BrowserInstanceManager();

// Start the API server using Express
const app = express();
const port = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// Routes
app.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// app.get('/test', (req, res) => {
//     res.sendFile(path.join(__dirname, 'test.html'));
// });

app.post('/api/search', async (req, res): Promise<void> => {
    try {
        const { from, to } = req.body;
        
        if (!from || !to) {
            res.status(400).json({
                success: false,
                error: 'Directions are required'
            });
            return;
        }

        if (!browserInstance) {
            res.status(500).json({ 
                error: 'Browser not initialized',
                message: 'Please try again later'
            });
            return;
        }

        var query = `#/directions?to=${to}&from=${from}&textDirectionsVisible=true`;
        // const htmlFilePath = path.resolve(__dirname, 'test.html');
        // const fileUrl = pathToFileURL(htmlFilePath).toString() + query;
        await browserInstance.browser.navigate("http://localhost:3000/test.html" + query);

        const result = await browserInstance.browser.getListOfElements();

        var list = result.map((item, index) => ({
                id: index + 1,
                text: item
            }));
        
        res.json({
            success: true,
            data: { Directions: list },
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        console.error('Error searching store:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to search store',
            message: error instanceof Error ? error.message : 'Unknown error'
        });
    }
});

// Graceful shutdown
process.on('SIGINT', async () => {
    console.log('\nShutting down gracefully...');
    if (browserInstance) {
        await browserInstance.browser.close();
    }
    process.exit(0);
});

process.on('SIGTERM', async () => {
    console.log('\nShutting down gracefully...');
    if (browserInstance) {
        await browserInstance.browser.close();
    }
    process.exit(0);
});

// Start server
app.listen(port, async () => {
    console.log(`Express server running on http://localhost:${port}`);
    console.log('Available endpoints:');
    console.log(`  GET  /health - Health check`);
    console.log(`  GET  /test - Test HTML page`);
    console.log(`  POST /api/search - Search for a store`);
    
    // Initialize browser after server starts
    await initializeBrowser();
});

async function initializeBrowser() {
    try {
        await browserInstance.initialize();
        console.log('Headless browser initialized.');
    } catch (error) {
        console.error('Failed to initialize headless browser:', error);
    }
}

