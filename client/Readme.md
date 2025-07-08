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

## License

MIT License
