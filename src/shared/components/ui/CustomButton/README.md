# CustomButton Component

A modern, reusable button component built with Vue 3 Composition API and TypeScript, following Feature Sliced Design principles.

## Features

- 🎨 Multiple variants (primary, secondary, danger, ghost)
- 📏 Three sizes (small, medium, large)
- ⏳ Loading state with spinner animation
- ♿ Accessibility support with proper ARIA attributes
- 🎯 TypeScript support with full type safety
- 🔧 Fully customizable with slots
- 🚀 Optimized performance with computed classes

## Usage

### Basic Usage

```vue
<template>
  <CustomButton @click="handleClick">
    Click me!
  </CustomButton>
</template>

<script setup lang="ts">
import { CustomButton } from "@/shared/components/ui/CustomButton";

const handleClick = (event: MouseEvent) => {
  console.log('Button clicked!', event);
};
</script>
```

### With Props

```vue
<template>
  <div class="space-y-4">
    <!-- Primary button -->
    <CustomButton 
      variant="primary" 
      size="large"
      @click="handleSubmit"
    >
      Submit Form
    </CustomButton>

    <!-- Loading button -->
    <CustomButton 
      variant="secondary"
      :loading="isLoading"
      :disabled="isSubmitting"
      @click="handleSave"
    >
      Save Changes
    </CustomButton>

    <!-- Danger button -->
    <CustomButton 
      variant="danger"
      size="small"
      @click="handleDelete"
    >
      Delete Item
    </CustomButton>

    <!-- Ghost button -->
    <CustomButton 
      variant="ghost"
      @click="handleCancel"
    >
      Cancel
    </CustomButton>
  </div>
</template>
```

### Form Integration

```vue
<template>
  <form @submit.prevent="onSubmit">
    <CustomButton 
      type="submit"
      variant="primary"
      :loading="isSubmitting"
      :disabled="!isFormValid"
    >
      {{ isSubmitting ? 'Submitting...' : 'Submit' }}
    </CustomButton>
  </form>
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'primary' \| 'secondary' \| 'danger' \| 'ghost'` | `'primary'` | Button style variant |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | Button size |
| `disabled` | `boolean` | `false` | Whether the button is disabled |
| `loading` | `boolean` | `false` | Whether to show loading spinner |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | HTML button type |
| `label` | `string` | `''` | Fallback text when no slot content |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `click` | `MouseEvent` | Emitted when button is clicked |

## Slots

| Slot | Description |
|------|-------------|
| `default` | Button content (text, icons, etc.) |

## Variants

### Primary
Blue background, white text. Used for main call-to-action buttons.

### Secondary  
Gray background, dark text. Used for secondary actions.

### Danger
Red background, white text. Used for destructive actions like delete.

### Ghost
Transparent background, colored text. Used for subtle actions.

## Sizes

- **Small**: `px-3 py-1.5 text-sm` - Compact buttons for tight spaces
- **Medium**: `px-4 py-2 text-sm` - Default size for most use cases
- **Large**: `px-6 py-3 text-base` - Prominent buttons for main actions

## Accessibility

The component includes built-in accessibility features:

- Proper keyboard navigation support
- Focus ring indicators
- Disabled state handling
- Semantic HTML button element
- ARIA-compliant loading states

## Styling

The component uses Tailwind CSS classes and can be customized by:

1. Modifying the variant classes in the component
2. Overriding CSS variables in your theme
3. Using Tailwind's utility classes on the parent element

## TypeScript Support

Full TypeScript support is included with exported types:

```typescript
import type { 
  CustomButtonProps, 
  ButtonVariant, 
  ButtonSize, 
  ButtonType 
} from "@/shared/components/ui/CustomButton";
```

## Examples

### Loading Button with Custom Content

```vue
<CustomButton 
  variant="primary"
  :loading="isProcessing"
  @click="processData"
>
  <Icon name="upload" class="mr-2" />
  {{ isProcessing ? 'Processing...' : 'Upload File' }}
</CustomButton>
```

### Icon Button

```vue
<CustomButton 
  variant="ghost"
  size="small"
  @click="toggleMenu"
>
  <Icon name="menu" />
</CustomButton>
```

## Best Practices

1. **Use appropriate variants**: Primary for main actions, secondary for alternative actions, danger for destructive actions
2. **Show loading states**: Always use the loading prop for async operations
3. **Provide feedback**: Use the click event to provide user feedback
4. **Accessible labels**: Ensure button text clearly describes the action
5. **Consistent sizing**: Use consistent button sizes within the same interface area