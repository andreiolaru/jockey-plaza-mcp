import puppeteer, { Browser, Page, PuppeteerLifeCycleEvent } from "puppeteer";
import * as cheerio from 'cheerio';

export interface BrowserOptions {
    headless?: boolean;
    script: string;
}

export class HeadlessBrowser {
    private browser: Browser | null = null;
    private page: Page | null = null;

    async launch(script: string): Promise<void> {
        const start = Date.now();
        console.log('[HeadlessBrowser] launch() started');
        try {
            this.browser = await puppeteer.launch({
                headless: "new",
                //  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', // Adjust path as needed
                 args: [
                    '--no-sandbox',
                    '--disable-setuid-sandbox',
                    '--disable-dev-shm-usage',
                    '--disable-accelerated-2d-canvas',
                    '--no-zygote',
                    '--single-process',
                    '--disable-background-networking',
                    '--disable-background-timer-throttling',
                    '--disable-backgrounding-occluded-windows',
                    '--disable-breakpad',
                    '--disable-client-side-phishing-detection',
                    '--disable-component-update',
                    '--disable-default-apps',
                    '--disable-domain-reliability',
                    '--disable-extensions',
                    '--disable-features=site-per-process,TranslateUI,AudioServiceOutOfProcess,IsolateOrigins',
                    '--disable-hang-monitor',
                    '--disable-ipc-flooding-protection',
                    '--disable-popup-blocking',
                    '--disable-prompt-on-repost',
                    '--disable-renderer-backgrounding',
                    '--disable-sync',
                    '--force-color-profile=srgb',
                    '--metrics-recording-only',
                    '--mute-audio',
                    '--no-first-run',
                    '--safebrowsing-disable-auto-update',
                    '--enable-unsafe-swiftshader'
                 ]
            });
            this.page = await this.browser.newPage();

            // Listen for browser console messages and print them in Node.js
            this.page.on('console', msg => {
                console.log('[browser]', msg.text());
            });

            // Inject script to run on page load
            if (script != null && script.trim() !== '') {
                await this.page.evaluateOnNewDocument(script);
            }
        } finally {
            const end = Date.now();
            console.log(`[HeadlessBrowser] launch() finished in ${end - start} ms`);
        }
    }

    async navigate(url: string, options?: { waitUntil?: PuppeteerLifeCycleEvent | PuppeteerLifeCycleEvent[], timeout?: number }): Promise<void> {
        const start = Date.now();
        console.log('[HeadlessBrowser] navigate() started');
        try {
            if (!this.page) throw new Error('Browser not launched');

            // Default options optimized for faster loading
            const navigationOptions = {
                waitUntil: options?.waitUntil || 'domcontentloaded', // Faster than networkidle2
                timeout: options?.timeout || 15000
            };

            console.log(`[HeadlessBrowser] Using navigation options: ${JSON.stringify(navigationOptions)}`);
            console.log(`[HeadlessBrowser] Navigating to URL: ${url}`);
            await this.page.goto(url, navigationOptions);
        } finally {
            const end = Date.now();
            console.log(`[HeadlessBrowser] navigate() finished in ${end - start} ms`);
        }
    }

    async getHtml(): Promise<string> {
        const start = Date.now();
        console.log('[HeadlessBrowser] getHtml() started');
        try {
            if (!this.page) throw new Error('Browser not launched');
            return await this.page.content();
        } finally {
            const end = Date.now();
            console.log(`[HeadlessBrowser] getHtml() finished in ${end - start} ms`);
        }
    }

    async close(): Promise<void> {
        const start = Date.now();
        console.log('[HeadlessBrowser] close() started');
        try {
            if (this.browser) await this.browser.close();
        } finally {
            const end = Date.now();
            console.log(`[HeadlessBrowser] close() finished in ${end - start} ms`);
        }
    }

    async waitForShadowDOM(selector: string, options?: {
        timeout?: number,
        checkInterval?: number,
        contentCheck?: string // CSS selector to wait for inside shadow DOM
    }): Promise<any> {
        const start = Date.now();
        console.log('[HeadlessBrowser] waitForShadowDOM() started');
        try {
            if (!this.page) throw new Error('Browser not launched');

            // First wait for the host element to exist
            await this.page.waitForSelector(selector, { timeout: options?.timeout || 30000 });

            // Then wait for its shadow root to be populated
            return await this.page.evaluateHandle((sel, opts) => {
                return new Promise((resolve) => {
                    const timeout = opts?.timeout || 30000;
                    const checkInterval = opts?.checkInterval || 100;
                    const contentSelector = opts?.contentCheck || null;
                    const startTime = Date.now();

                    // Function to check if shadow root is ready with specific content
                    const checkShadowRoot = () => {
                        const host = document.querySelector(sel);
                        if (!host || !host.shadowRoot) return false;

                        // Basic check - has content
                        if (host.shadowRoot.innerHTML.length === 0) return false;

                        // If we're looking for specific content within the shadow DOM
                        if (contentSelector) {
                            const contentReady = host.shadowRoot.querySelector(contentSelector);
                            if (!contentReady) return false;
                        }

                        console.log(`Shadow DOM for ${sel} is ready after ${Date.now() - startTime}ms`);
                        resolve(host.shadowRoot.innerHTML);
                        return true;
                    };

                    // Try immediately first
                    if (checkShadowRoot()) return;

                    // If not ready, set up both polling and observer for redundancy
                    const checkInterval_id = setInterval(() => {
                        if (checkShadowRoot()) {
                            clearInterval(checkInterval_id);
                        }

                        // Safety timeout check
                        if (Date.now() - startTime > timeout) {
                            clearInterval(checkInterval_id);
                            console.log(`Shadow DOM wait timed out after ${Date.now() - startTime}ms`);
                            resolve(null);
                        }
                    }, checkInterval);

                    // Also set up an observer for faster detection in some cases
                    const observer = new MutationObserver(() => {
                        if (checkShadowRoot()) {
                            observer.disconnect();
                            clearInterval(checkInterval_id);
                        }
                    });

                    // Start observing with a configuration optimized for shadow DOM
                    observer.observe(document.body, {
                        childList: true,
                        subtree: true,
                        attributes: true
                    });

                    // Fallback timeout
                    setTimeout(() => {
                        observer.disconnect();
                        clearInterval(checkInterval_id);

                        // One last check before giving up
                        if (!checkShadowRoot()) {
                            console.log(`Shadow DOM wait timed out after ${timeout}ms`);
                            resolve(null);
                        }
                    }, timeout);
                });
            }, selector, {
                timeout: options?.timeout || 30000,
                checkInterval: options?.checkInterval || 100,
                contentCheck: options?.contentCheck
            });
        } finally {
            const end = Date.now();
            console.log(`[HeadlessBrowser] waitForShadowDOM() finished in ${end - start} ms`);
        }
    }

    async getListOfElements(): Promise<string[]> {
        const shadowContent = await this.waitForShadowDOM('[id="mappedin-map"]', {
            timeout: 10000, // Longer timeout
            contentCheck: '[class*="directions-textstyle__InstructionText"]', // Wait for this specific content
            checkInterval: 200 // Check more frequently
        });

        var matches: { html: string, element: cheerio.Cheerio, text: string }[] = [];

        if (shadowContent) {
            const $ = cheerio.load(shadowContent.toString());

            $('[class]').each((_, el) => {
                const classList = ($(el).attr('class') || '').split(/\s+/);
                if (classList.some(cls => cls.startsWith('directions-textstyle__InstructionText'))) {
                    // Get all <p> descendants' text, joined by space
                    const pTexts = $(el).find('p');

                    matches.push({
                        html: $.html(el),
                        element: pTexts,
                        text: $(el).text().trim()
                    });
                }
            });

            return matches.map(m => m.text);
        }

        return [];
    }
}
