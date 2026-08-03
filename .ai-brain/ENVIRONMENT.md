# Development environment

- User experience level: creator; workflow must also support complete beginners
- Operating system: Windows
- Runtime and version: Node.js 22.15.1 (package supports Node.js 20+)
- Package manager and version: npm 11.7.0
- Install command: `npm install`
- Development command: `node ./bin/plan-ai.mjs --help`
- Test command: `npm test`
- Build/package command: `npm run pack:check`
- Container strategy: native Node; Docker is unnecessary for this dependency-free single-service CLI
- External services: none

## Setup decision

Keep Plan AI Brain dependency-free and use native Node/npm for the shortest installation path. Generated projects may choose Docker/devcontainer only when multiple services, native dependencies, reproducibility or CI parity justify it. All setup choices and verified commands must be recorded here for beginner-friendly continuation.
