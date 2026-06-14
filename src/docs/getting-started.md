# 🚀 Getting Started with Ops-Cockpit

Ops-Cockpit is an enterprise-grade cloud operations dashboard designed for modern multi-region topologies. This guide walks you through the initial local setup, prerequisite configuration, and execution scripts.

## Prerequisite Environment Setup

Ensure your local machine satisfies the following hardware and software requirements:
- **Node.js**: `v18.0.0` or higher (tested on `v20.x` and `v22.x`)
- **Package Manager**: `npm` (v9+) or `bun` (v1.0+)
- **Operating System**: macOS 13+, Linux (Ubuntu 22.04+), or Windows 11 (via WSL2)

## 📥 Cloning and Installation

Run the following commands in your shell to fetch the repository and resolve node dependencies:

```bash
# 1. Clone the repository
git clone https://github.com/arjun-basu001/ops-cockpit.git

# 2. Navigate to the directory
cd ops-cockpit

# 3. Clean install all core dependencies
npm install
# Or if you are using Bun:
bun install
```

## ⚡ Quick-Start Scripts

Ops-Cockpit utilizes Vite for low-overhead bundling and React 19 for rendering.

### Development Mode

To start the local development server with Hot Module Replacement (HMR) and host configuration on `0.0.0.0`:

```bash
npm run dev
# Or:
bun run dev
```
By default, this maps the dashboard to `http://localhost:3000`. The server binds to `0.0.0.0` to support remote debugging across container namespaces.

### Compiling Production Assets

To compile optimized, tree-shaken static assets directly into the `/docs` directory (optimized for GitHub Pages consumption):

```bash
npm run build
# Or:
bun run build
```

### Type Verification and Linting

Ops-Cockpit implements strict TypeScript standards. To execute the compiler type-check engine without generating emit files:

```bash
npm run lint
# Or:
bun run lint
```
This runs `tsc --noEmit` to validate namespace bindings, interface declarations, and hook structures.
