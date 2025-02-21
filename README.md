# Pharmaware Documentation

## Overview
Project description and architecture overview, explaining how Electron, React, Express, and Webpack work together.

## Getting Started
### Prerequisites
- Node.js (version 22.14.0)
- npm or yarn
- Any other system requirements

### Installation
```bash
# Clone the repository
git clone https://github.com/BrendonChirume/pharmaware-dispense.git

# Install dependencies
npm install

# Development build
npm run dev

# Production build
npm run build
```

## Project Structure
```
project-root/
├── src/
│   ├── main/                 # Electron main process
       └── server/             # Express backend
│   ├── renderer/            # React frontend
│   
├── webpack/
│   ├── main.config.js      # Webpack config for main process
│   └── renderer.config.js   # Webpack config for renderer
└── [other config files]
```

## Main Process (Electron)
- Window management
- System integration
- IPC handling

## Renderer Process (React)
### Component Documentation
- Component hierarchy
- State management
- Routing
- IPC communication with main process

## Backend (Express)
### API Documentation
#### Endpoints
- `GET /api/resource`
- `POST /api/resource`
- etc.

### Database Schema (if applicable)
- Tables/Collections
- Relationships
- Indexes

## Build Process
### Webpack Configuration
- Main process configuration
- Renderer process configuration
- Development vs Production builds

### Development
```bash
# Start development server
npm run dev

# Run tests
npm test

# Lint code
npm run lint
```

### Production
```bash
# Build for production
npm run build

# Package application
npm run package
```

## Testing
- Unit testing setup
- Integration testing
- E2E testing

## Troubleshooting
Common issues and their solutions

## Contributing
Guidelines for contributing to the project

## License
Project license information