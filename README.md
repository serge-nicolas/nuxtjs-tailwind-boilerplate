# MUDS Nuxt Application

A modern Nuxt.js 3D game application with TypeScript, TailwindCSS, and SCSS support, built using feature-sliced design architecture.

Look at the [Nuxt documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

## Project Structure

The application follows feature-sliced design architecture with clear separation of concerns:

```
muds-app/
├── src/
│   ├── app/                    # Application layer
│   │   ├── components/        # App-level components
│   │   ├── layouts/          # Layout components
│   │   ├── middleware/       # Route middleware
│   │   ├── routes/          # Page components (Nuxt pages)
│   │   └── router.options.ts # Router configuration
│   ├── assets/              # Static assets (empty, using root assets)
│   ├── features/            # Feature modules (business logic)
│   ├── pages/               # Legacy page structure
│   │   ├── home/
│   │   └── login/
│   ├── shared/              # Shared utilities and components
│   │   ├── components/      # Reusable components
│   │   │   └── ui/         # UI component library
│   │   │       └── Button/ # Example component structure
│   │   ├── css/            # Global styles and utilities
│   │   │   ├── texts.scss   # Typography styles
│   │   │   ├── theme.scss   # Theme variables
│   │   │   └── utilities.scss # Utility classes
│   │   └── lib/            # Shared libraries and utilities
│   └── app.vue             # Root application component
├── assets/                 # Static assets
│   └── obj/               # 3D objects and models
├── public/                # Public static files
└── docs/                  # Documentation
```

### Directory Usage (Feature-Sliced Design)

- **`app/`**: Application layer - everything that makes the app run
  - `layouts/`: Layout components for different page structures
  - `routes/`: Page components (configured as Nuxt pages directory)
  - `middleware/`: Route-level middleware for authentication, guards, etc.
  - `components/`: App-level components

- **`features/`**: Reused implementations of entire product features (business value)

- **`shared/`**: Reusable functionality detached from business specifics
  - `components/ui/`: UI component library with structured components
  - `css/`: Global stylesheets and design system utilities
  - `lib/`: Shared libraries and utilities

- **`assets/`**: Static assets including 3D models and objects

## Styling with SCSS

The project uses **TailwindCSS** with **SCSS** utilities for styling:

### SCSS Architecture

The Nuxt configuration imports SCSS files from `src/shared/css/`:

```scss
// nuxt.config.ts css array
css: [
  "./src/shared/css/utilities.scss",
  "./src/shared/css/texts.scss", 
  "./src/shared/css/theme.scss",
]
```

### Available SCSS Modules

1. **`texts.scss`** - Typography utilities:
   ```scss
   h1 { @apply font-bold text-2xl; }
   h2 { @apply font-bold text-xl; }
   ```

2. **`utilities.scss`** - Custom utility classes:
   ```scss
   @utility withBorder {
       border: 1px solid #d1d5db;
       border-radius: 0.375rem;
   }
   @utilities withPadding {
       padding: 0.5rem;
   }
   ```

3. **`theme.scss`** - Theme variables and custom properties

### Using Styles in Components

You can use styles in your Vue components in multiple ways:

1. **TailwindCSS classes** (preferred for utility-first styling):
   ```vue
   <div class="flex items-center justify-center p-4">
   ```

2. **Custom SCSS utility classes** (defined in shared modules):
   ```vue
   <div class="withBorder withPadding">
   ```

3. **Component-scoped SCSS**:
   ```vue
   <style lang="scss" scoped>
   .my-component {
     @apply bg-blue-500;

     &:hover {
       @apply bg-blue-600;
     }
   }
   </style>
   ```

## 3D Game Development Features

- **3D Assets**: Support for 3D models in `/assets/obj/` directory
- **WebGL Integration**: Ready for Three.js/Babylon.js integration
- **Performance Optimization**: Configured for 3D game performance with SSR disabled
- **Asset Management**: Proper alias configuration for 3D assets

## Configuration

- **Nuxt Config**: `nuxt.config.ts` - Main configuration with custom directory structure
- **TypeScript**: `tsconfig.json` - TypeScript configuration
- **TailwindCSS**: `tailwind.config.mjs` - TailwindCSS configuration
- **PostCSS**: `postcss.config.mjs` - PostCSS configuration
- **ESLint**: `eslint.config.mjs` - Linting configuration

### Path Aliases

The following aliases are configured for easier imports:

```typescript
"@": "./src"
"@components": "./src/app/components"
"@routes": "./src/app/routes"
"@layouts": "./src/app/layouts"
"@shared": "./src/shared"
"@pages": "./src/pages"
"@css": "./src/shared/css"
"images": "./assets/images"
"obj": "./assets/obj"
```

## Setup

Make sure to install dependencies:

```bash
yarn install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
yarn dev
```

## Production

Build the application for production:

```bash
yarn build
```

Locally preview production build:

```bash
yarn preview
```

## Key Features

- **NuxtJS v4**: Latest Nuxt.js framework
- **TypeScript**: Full TypeScript support with strict type checking
- **TailwindCSS**: Utility-first CSS framework with Vite integration
- **SCSS**: Support for SCSS with modular architecture
- **3D Ready**: Configured for 3D game development with Babylon.js/Three.js
- **Feature-Sliced Design**: Modern architecture pattern for scalable applications
- **Internationalization**: i18n support with `@nuxtjs/i18n`
- **Icons**: Icon support with `@nuxt/icon`
- **Images**: Optimized images with `@nuxt/image`
- **Fonts**: Font optimization with `@nuxt/fonts`
- **ESLint**: Code linting with `@nuxt/eslint`
- **Testing**: Test utilities with `@nuxt/test-utils`

## Best Practices

1. **Architecture**: Follow feature-sliced design principles (SOLID, KISS, DRY)
2. **Exports**: Always use named exports, no default exports
3. **Component Organization**: 
   - Feature-specific components in `features/[feature-name]/`
   - Shared components in `shared/components/ui/`
4. **Styling**: Prefer TailwindCSS utilities, use SCSS for complex custom styles
5. **Layouts**: Use the layout system for consistent page structure
6. **TypeScript**: Leverage TypeScript for better developer experience and code quality

## Actions

### Create Shared UI Component

**Need**: ComponentName

**Steps**:
1. Create folder structure: `src/shared/components/ui/[ComponentName]/`
2. Create component files:
   - `[ComponentName].vue` - Main component file
   - `index.ts` - Export file
   - `types.ts` - TypeScript definitions
   - `README.md` - Component documentation

**Template for `[ComponentName].vue`**:
```vue
<template>
  <div class="component-name">
    <!-- component content -->
  </div>
</template>

<script setup lang="ts">
import type { ComponentNameProps } from './types';

interface Props extends ComponentNameProps {
  // component props
}

const props = withDefaults(defineProps<Props>(), {
  // default values
});

// component logic
</script>

<style scoped lang="scss">
.component-name {
  /* component styles */
}
</style>
```

**Template for `index.ts`**:
```typescript
export { default as ComponentName } from './ComponentName.vue';
export type * from './types';
```

**Template for `types.ts`**:
```typescript
export interface ComponentNameProps {
  // component prop types
}
```

## Development Workflow

1. **Before Execution**: Evaluate feasibility, document in `docs/done/prompts/HISTORY.md`
2. **After Execution**: 
   - Write missing types
   - Run build script
   - Update semantic versioning in `package.json`, `app.json`, and `CHANGELOG.md`
   - Commit following semantic commit conventions
   - Keep project structure in README.md accurate

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.