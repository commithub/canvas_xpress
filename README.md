# CanvasXpress Bar Chart React App

A simple React application demonstrating CanvasXpress bar charts with external mock data.

## Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js** (version 14.0 or higher)
  - Download from [nodejs.org](https://nodejs.org/)
  - Verify installation: `node --version`
- **npm** (comes with Node.js)
  - Verify installation: `npm --version`

## Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
cd cxpress_boilerplate
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required packages including:
- React and React DOM
- CanvasXpress React wrapper
- CRACO (Create React App Configuration Override)
- Node.js polyfills for browser compatibility

### 3. Start the Development Server

```bash
npm start
```

The application will open in your browser at [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── App.js              # Main application component
├── BarChart.js         # CanvasXpress bar chart component
├── mockData.js         # External mock data and configuration
└── index.js            # Application entry point

public/
├── index.html          # HTML template with CanvasXpress CDN links
└── ...

craco.config.js         # Webpack configuration for Node.js polyfills
package.json            # Project dependencies and scripts
```

## Features

- **CanvasXpress Bar Chart** - Interactive bar chart with sample data
- **External Data** - Mock data stored in separate file for easy modification
- **React Integration** - Uses CanvasXpress React wrapper
- **Browser Compatibility** - Configured with polyfills for Node.js modules

## Available Scripts

- `npm start` - Runs the development server
- `npm run build` - Builds the app for production
- `npm test` - Runs the test suite
- `npm run eject` - Ejects from Create React App (not recommended)

## Environment Variables

No environment variables are required for this project.

## Troubleshooting

If you encounter issues:

1. **Module resolution errors** - Ensure all dependencies are installed with `npm install`
2. **CanvasXpress not loading** - Check that the CDN links in `public/index.html` are accessible
3. **Build errors** - Clear node_modules and reinstall: `rm -rf node_modules && npm install`

## Learn More

- [CanvasXpress Documentation](https://canvasxpress.org/)
- [React Documentation](https://reactjs.org/)
- [Create React App Documentation](https://facebook.github.io/create-react-app/docs/getting-started)
