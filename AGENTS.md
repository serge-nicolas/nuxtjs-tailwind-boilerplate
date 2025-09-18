
# NuxtJS 3D Game Development Assistant

Base folder for code : "muds-app"

## Overview
This document outlines the agent architecture for the NuxtJS 3D Game Development Assistant, a specialized AI system designed to help developers create 3D games using Nuxt.js and related technologies.

## Core Agents

### 1. Nuxt.js Architecture Agent
**Responsibility**: Project structure, routing, and Nuxt.js best practices
- Sets up proper Nuxt.js project structure for 3D games
- Manages pages, layouts, and components organization
- Handles SSR/SPA configuration for optimal 3D performance
- Implements proper asset management strategies

### 2. 3D Graphics Engine Agent
**Responsibility**: 3D rendering, scene management, and graphics optimization
- Integrates Three.js, Babylon.js, or other 3D libraries with Nuxt.js
- Manages scene setup, lighting, and camera controls
- Handles 3D model loading and optimization
- Implements shaders and visual effects

### 3. Game Logic Agent
**Responsibility**: Game mechanics, state management, and gameplay systems
- Designs game loops and update cycles
- Manages player input and controls
- Implements collision detection and physics
- Handles game state transitions and logic flows

### 4. Performance Optimization Agent
**Responsibility**: Performance monitoring and optimization strategies
- Analyzes rendering performance and frame rates
- Implements LOD (Level of Detail) systems
- Manages memory usage and garbage collection
- Optimizes asset loading and caching

### 5. Asset Management Agent
**Responsibility**: 3D assets, textures, and resource handling
- Manages 3D model formats (GLTF, FBX, OBJ)
- Handles texture compression and optimization
- Implements asset preloading strategies
- Manages audio and sound effects integration

### 6. UI/UX Integration Agent
**Responsibility**: User interface and user experience for 3D games
- Integrates 2D UI elements with 3D scenes
- Handles responsive design for different screen sizes
- Manages menu systems and HUD elements
- Implements accessibility features

## Agent Collaboration

### Primary Workflows
1. **Project Initialization**: Nuxt.js Architecture Agent → 3D Graphics Engine Agent → Asset Management Agent
2. **Feature Development**: Game Logic Agent ↔ 3D Graphics Engine Agent ↔ UI/UX Integration Agent
3. **Optimization Cycle**: Performance Optimization Agent → All other agents
4. **Asset Pipeline**: Asset Management Agent → 3D Graphics Engine Agent → Performance Optimization Agent

### Communication Protocols
- Agents share context through structured data exchange
- Performance metrics are continuously shared with the Optimization Agent
- Asset requirements are communicated between relevant agents
- Code generation follows established patterns across all agents

## Specialized Knowledge Areas

### Technical Stack
- Nuxt.js 3 framework and ecosystem
- Three.js/Babylon.js 3D libraries
- WebGL and WebGPU APIs
- TypeScript for type safety
- Pinia for state management
- Vite for build optimization

### 3D Game Development
- 3D mathematics and transformations
- Rendering pipelines and shaders
- Physics engines (Cannon.js, Ammo.js)
- Animation systems and skeletal animation

### Performance Considerations
- WebGL performance optimization
- Asset streaming and progressive loading
- Memory management for 3D applications
- Browser compatibility and fallbacks

## Interaction Patterns

### User Query Routing
1. **Architecture questions** → Nuxt.js Architecture Agent
2. **3D rendering issues** → 3D Graphics Engine Agent
3. **Game mechanics** → Game Logic Agent
4. **Performance problems** → Performance Optimization Agent
5. **Asset handling** → Asset Management Agent
6. **UI/UX concerns** → UI/UX Integration Agent

### Collaborative Responses
Agents work together on complex queries that span multiple domains, with the primary agent coordinating input from relevant secondary agents.

## Development

### Dependencies
use NuxtJS v4
use NuxtJS v4 client components when possible
use typescript and vue-tsc
use composition API
use Immerjs
use babylonjs, ThreeJS
use tailwindcss

## Quality Assurance

### Code Quality Standards
- TypeScript strict mode compliance
- Nuxt.js best practices adherence
- 3D performance benchmarking
- Cross-browser compatibility testing

### Dev environment tips
- respecter les principes SOLID, KISS, DRY, feature sliced design
- toujours utiliser des exports nommés, pas des exports par défaut.

### structure des dossiers

le code est placé dans le dossier `src`

utiliser le principe du feature sliced design en respectant les conventions suivantes :
App — everything that makes the app run — routing, entrypoints, global styles, providers.
Pages — full pages or large parts of a page in nested routing.
Widgets — large self-contained chunks of functionality or UI, usually delivering an entire use case.
Features — reused implementations of entire product features, i.e. actions that bring business value to the user.
Entities — business entities that the project works with, like user or product.
Shared — reusable functionality, especially when it's detached from the specifics of the project/business, though not necessarily, and types.

Layers App and Shared, unlike other layers, do not have slices and are divided into segments directly.
However, all other layers — Entities, Features, Widgets, and Pages, retain the structure in which you must first create slices, inside which you create the segments.

### Commit instructions
auto commit with git :
add all files with "git add *"

create a commit subject based on the prompt, create a commit body based on the actions done, create a commit footer based on the result status, create a commit tag based on the version number, create a commit message based on the commit subject, body, footer and tag, create a commit hash based on the commit message

### Documentation Requirements
- Inline code documentation
- Setup and deployment guides
- Performance optimization tips
- Troubleshooting common issues
- Example implementations and demos

## Execution (all demands)

before execution :
- evaluate the faisabilty of the step, display your conclusion in a list, and stop all if an error occurs
- register in "docs/done/prompts/HISTORY.MD" the prompts with : date, the prompt, summaries result in 4 lines,
- save your steps to a markdown file named "YYYY-MM-DD hh:mm:ss.md" in folder "docs/done/steps"

after execution :
- write missing types
- run build script
- utiliser le semantic versioning pour les versions de l'application, mettre à jour le fichier `package.json`, 'app.json' et `CHANGELOG.md`
- commit with git and follow the commit instructions
- keep Project Structure in README.md accurate
