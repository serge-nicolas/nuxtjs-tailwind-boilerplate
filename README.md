# MUDS Nuxt Application

A modern Nuxt.js application with TypeScript, TailwindCSS, and SCSS support.

Look at the [Nuxt documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

## Project Structure

The application follows a feature-based architecture with clear separation of concerns:

```
src/
├── app/                    # Application layer
│   ├── layouts/           # Layout components
│   ├── middleware/        # Route middleware
│   ├── routes/           # Page components (Nuxt pages)
│   └── router.options.ts # Router configuration
├── assets/               # Static assets
│   └── css/
│       └── main.scss     # Main stylesheet entry point
├── features/             # Feature modules (business logic)
├── pages/                # Legacy page structure
│   ├── home/
│   └── login/
├── shared/               # Shared utilities and components
│   ├── components/       # Reusable components
│   └── css/             # Global styles and utilities
│       ├── layouts.scss  # Layout-specific styles
│       ├── texts.scss    # Typography styles
│       └── theme.scss    # Theme variables
└── app.vue              # Root application component
```

### Directory Usage

- **`app/`**: Core application configuration and routing
  - `layouts/`: Layout components for different page structures
  - `routes/`: Page components (configured as Nuxt pages directory)
  - `middleware/`: Route-level middleware for authentication, guards, etc.

- **`features/`**: Feature-based modules containing related components, composables, and business logic

- **`shared/`**: Cross-cutting concerns and reusable code
  - `components/`: UI components used across multiple features
  - `css/`: Global stylesheets and design system utilities

- **`assets/`**: Static assets including the main stylesheet entry point

## Styling with SCSS

The project uses a combination of **TailwindCSS** and **SCSS** for styling:

### SCSS Architecture

The main stylesheet (`src/assets/css/main.scss`) imports:
- TailwindCSS base styles
- Shared SCSS modules from `src/shared/css/`

```scss
@source "tailwindcss";
@source "../../shared/css/texts";
@source "../../shared/css/layouts";
```

### Available SCSS Modules

1. **`texts.scss`** - Typography utilities:
   ```scss
   h1 { @apply font-bold text-2xl; }
   h2 { @apply font-bold text-xl; }
   ```

2. **`layouts.scss`** - Layout utilities:
   ```scss
   .withBorder { @apply border border-gray-300 rounded-md; }
   .default-layout { @apply m-2 p-8 flex flex-col; }
   ```

3. **`theme.scss`** - Theme variables and custom properties

### Using Styles in Components

You can use styles in your Vue components in multiple ways:

1. **TailwindCSS classes** (preferred for utility-first styling):
   ```vue
   <div class="flex items-center justify-center p-4">
   ```

2. **SCSS utility classes** (defined in shared modules):
   ```vue
   <div class="default-layout withBorder">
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

## Configuration

- **Nuxt Config**: `nuxt.config.ts` - Main configuration with custom directory structure
- **TypeScript**: `tsconfig.json` - TypeScript configuration
- **TailwindCSS**: `tailwind.config.mjs` - TailwindCSS configuration
- **PostCSS**: `postcss.config.mjs` - PostCSS configuration
- **ESLint**: `eslint.config.mjs` - Linting configuration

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

- **TypeScript**: Full TypeScript support with strict type checking
- **TailwindCSS**: Utility-first CSS framework
- **SCSS**: Support for SCSS with modular architecture
- **Internationalization**: i18n support with `@nuxtjs/i18n`
- **Icons**: Icon support with `@nuxt/icon`
- **Images**: Optimized images with `@nuxt/image`
- **Fonts**: Font optimization with `@nuxt/fonts`
- **ESLint**: Code linting with `@nuxt/eslint`

## Best Practices

1. **Component Organization**: Place feature-specific components in `features/`, shared components in `shared/components/`
2. **Styling**: Prefer TailwindCSS utilities, use SCSS for complex custom styles
3. **Layouts**: Use the layout system for consistent page structure
4. **TypeScript**: Leverage TypeScript for better developer experience and code quality

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.