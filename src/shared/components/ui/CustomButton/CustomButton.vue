<template>
    <button
        :class="buttonClasses"
        :disabled="disabled || loading"
        :type="type"
        @click="handleClick"
    >
        <span v-if="loading" class="button-spinner">
            <svg
                class="animate-spin h-4 w-4"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
            >
                <circle
                    class="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    stroke-width="4"
                ></circle>
                <path
                    class="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
            </svg>
        </span>
        <span :class="{ 'opacity-0': loading }">
            ({{ variant }} {{ size }}) <slot>{{ label }}</slot>
        </span>
    </button>
</template>

<script setup lang="ts">
import { computed } from "vue";

import type { CustomButtonProps } from "./types";

const props = withDefaults(defineProps<CustomButtonProps>(), {
    variant: "primary",
    size: "medium",
    disabled: false,
    loading: false,
    type: "button",
    label: "",
});

const emit = defineEmits<{
    click: [event: MouseEvent];
}>();

const buttonClasses = computed(() => {
    const baseClasses = [
        "inline-flex",
        "items-center",
        "justify-center",
        "font-medium",
        "rounded-md",
        "transition-all",
        "duration-200",
        "focus:outline-none",
        "focus:ring-2",
        "focus:ring-offset-2",
        "disabled:opacity-50",
        "disabled:cursor-not-allowed",
        "relative",
        "max-w-auto",
    ];

    // Size classes
    const sizeClasses = {
        small: ["px-3", "py-1.5", "text-sm"],
        medium: ["px-4", "py-2", "text-sm"],
        large: ["px-6", "py-3", "text-base"],
    };

    // Variant classes
    const variantClasses = {
        primary: [
            "bg-blue-600",
            "text-white",
            "hover:bg-blue-700",
            "focus:ring-blue-500",
            "shadow-sm",
        ],
        secondary: [
            "bg-gray-200",
            "text-gray-900",
            "hover:bg-gray-300",
            "focus:ring-gray-500",
            "shadow-sm",
        ],
        danger: [
            "bg-red-600",
            "text-white",
            "hover:bg-red-700",
            "focus:ring-red-500",
            "shadow-sm",
        ],
        ghost: [
            "bg-transparent",
            "text-gray-700",
            "hover:bg-gray-100",
            "focus:ring-gray-500",
        ],
    };

    return [
        ...baseClasses,
        ...sizeClasses[props.size],
        ...variantClasses[props.variant],
    ].join(" ");
});

const handleClick = (event: MouseEvent): void => {
    if (!props.disabled && !props.loading) {
        emit("click", event);
    }
};
</script>

<style scoped>
@import "./CustomButton.scss";
.button-spinner {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
}
</style>
