import * as path from 'path';
import { pathToFileURL } from 'url';
import { HeadlessBrowser } from './headless-browser';
import { MCPServer, Tool } from '@modelcontextprotocol/sdk';

interface PlainObject {
    id: number;
    text: string;
}

class BrowserInstanceManager {
    private browser = new HeadlessBrowser();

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

            // launch browser without script injection
            logWithTime('Launching browser without script injection...');
            await this.browser.launch({ headless: true, script: '' });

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
    }
}

// Create a single instance of ListManager to keep the list in memory
const browserInstance = new BrowserInstanceManager();

const getListTool: Tool = {
    name: 'getList',
    description: 'Returns a list of directions between from and to',
    parameters: [
        { name: 'from', type: 'string', description: 'The starting name (inclusive)' },
        { name: 'to', type: 'string', description: 'The ending name (inclusive)' }
    ],
    execute: (params: { from: string, to: string }) => {
        const list = browserInstance.getList(params.from, params.to);
        return JSON.stringify(list);
    }
};

const server = new MCPServer({
    tools: [getListTool]
});

server.start();