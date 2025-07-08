# Jockey Plaza Server API

Express API server for Jockey Plaza mall navigation that provides endpoints to retrieve store information and search for directions between locations.

## Features

- Get list of stores from Jockey Plaza website
- Search for directions between locations
- Headless browser scraping of mall website
- RESTful API endpoints
- Static file serving for test pages

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn package managers

## Installation

1. Install dependencies:
```bash
npm install
```

## Running the Server

### Development Mode
To run the server in development mode with TypeScript compilation on-the-fly:
```bash
npm run dev
```

### Production Mode
To build and run the server:
```bash
npm start
```
This will:
1. Clean the `dist` folder
2. Compile TypeScript files
3. Copy static assets (test.html and assets folder)
4. Start the server

### Build Only
To build the project without starting the server:
```bash
npm run build
```

## API Endpoints

The server runs on `http://localhost:3000` and provides the following endpoints:

### Health Check
- **GET** `/health` - Returns server health status

### Store Information
- **GET** `/api/stores` - Retrieve list of all stores from Jockey Plaza

### Direction Search
- **POST** `/api/search` - Search for directions between locations
  - **Body**: 
    ```json
    {
      "from": "Main Entrance",
      "to": "Food Court"
    }
    ```

### Static Files
- **GET** `/test` - Test HTML page
- **GET** `/assets/*` - Static assets (images, CSS, JS files)

## Project Structure

```
server-api/
├── src/
│   ├── server.ts          # Main Express server
│   ├── headless-browser.ts # Browser automation logic
│   └── inject-script.ts   # Browser script injection
├── assets/                # Static assets
├── test.html             # Test page
├── dist/                 # Compiled output (generated)
├── package.json
├── tsconfig.json
└── README.md
```

## Configuration

The server uses the following default configuration:
- **Port**: 3000
- **Browser**: Headless Puppeteer instance
- **Target Website**: https://jockeyplaza.com.pe/

## Browser Automation

The server uses Puppeteer to:
- Navigate to the Jockey Plaza website
- Extract store information
- Scrape location data
- Generate mock directions between locations

## Development

### TypeScript Configuration
The project uses TypeScript with the following key settings:
- Target: ES2020
- Module: CommonJS
- Output directory: `./dist`
- Source maps enabled

### Scripts
- `npm run build` - Compile TypeScript and copy assets
- `npm run start` - Build and start production server
- `npm run dev` - Start development server with ts-node
- `npm run copy-assets` - Copy static files to dist folder

## Testing

You can test the API endpoints using:

1. **Browser**: Visit `http://localhost:3000/test` for the test page
2. **cURL**: 
   ```bash
   # Get stores
   curl http://localhost:3000/api/stores
   
   # Search directions
   curl -X POST http://localhost:3000/api/search \
     -H "Content-Type: application/json" \
     -d '{"from":"Main Entrance","to":"Food Court"}'
   ```

## Troubleshooting

### Common Issues

1. **Port already in use**: Change the port in `server.ts` or stop other services using port 3000
2. **Browser initialization fails**: Ensure you have sufficient permissions and Chrome/Chromium installed
3. **Build errors**: Run `npm install` to ensure all dependencies are installed

### Debugging

Use the VS Code debug configuration:
1. Open the project in VS Code
2. Press F5 or use "Debug npm run start" configuration
3. Set breakpoints in TypeScript files

## License

MIT License
