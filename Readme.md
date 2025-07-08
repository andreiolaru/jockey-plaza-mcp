# Jockey Plaza Client

React-based web client for the Jockey Plaza navigation system. This client application provides a user-friendly interface to search for directions between locations in the mall.

## Features

- Simple and intuitive user interface
- Input fields for "from" and "to" locations
- Real-time direction search
- Step-by-step navigation instructions
- Responsive design for mobile and desktop
- Error handling and loading states

## Prerequisites

- Node.js (v14 or higher)
- npm package manager
- Running server-api on `http://localhost:3000`

## Installation

1. Install dependencies:
```bash
npm install
```

## Running the Client

### Development Mode
To start the client application:
```bash
npm start
```

This will:
1. Start an HTTP server on port 3001
2. Automatically open your browser to `http://localhost:3001`
3. Serve the React application

The application will be available at: `http://localhost:3001`

## Usage

1. Make sure the server-api is running on `http://localhost:3000`
2. Open the client application in your browser
3. Enter a starting location in the "From" field (e.g., "Main Entrance")
4. Enter a destination in the "To" field (e.g., "Food Court")
5. Click "Get Directions" to retrieve navigation instructions

## Project Structure

```
client/
├── index.html          # Main HTML file with React app
├── package.json        # Dependencies and scripts
├── README.md          # This file
└── .gitignore         # Git ignore patterns
```

## Technology Stack

- **React 18**: UI library loaded via CDN
- **Babel Standalone**: JSX transformation in the browser
- **HTTP Server**: Simple static file server
- **Vanilla CSS**: Responsive styling without frameworks

## API Integration

The client makes HTTP requests to the server-api:
- **Endpoint**: `POST http://localhost:3000/api/search`
- **Request Body**: 
  ```json
  {
    "from": "starting location",
    "to": "destination location"
  }
  ```

## Configuration

### Server URL
The client is configured to connect to the server-api at `http://localhost:3000`. To change this, modify the fetch URL in the `index.html` file:

```javascript
const response = await fetch('http://localhost:3000/api/search', {
  // ... rest of the configuration
});
```

### Port Configuration
The client runs on port 3001 by default. To change this, modify the start script in `package.json`:

```json
{
  "scripts": {
    "start": "npx http-server . -p 3001 -o"
  }
}
```

## Features Overview

### User Interface
- Clean, modern design with responsive layout
- Form validation for required fields
- Loading indicators during API calls
- Error messages for failed requests

### Responsive Design
- Mobile-friendly interface
- Adaptive grid layout for different screen sizes
- Touch-friendly input elements

### Error Handling
- Network connection errors
- Server-side error responses
- Form validation errors
- User-friendly error messages

## Development

### File Structure
The application is built as a single HTML file with embedded:
- CSS styles in `<style>` tags
- React components in `<script type="text/babel">` tags
- External dependencies loaded via CDN

### Customization
To customize the appearance:
1. Modify the CSS styles in the `<style>` section
2. Update the React component structure in the `<script>` section
3. Change colors, fonts, and layout in the CSS variables

## Troubleshooting

### Common Issues

1. **Server not responding**: Ensure the server-api is running on port 3000
2. **Port already in use**: Change the port in package.json or stop other services using port 3001
3. **CORS errors**: Make sure the server-api has CORS enabled (it should by default)

### Testing Connection
You can test if the server is running by visiting:
- `http://localhost:3000/health` - Should return server health status

### Browser Compatibility
The application requires a modern browser that supports:
- ES6+ JavaScript features
- Fetch API
- CSS Grid and Flexbox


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


