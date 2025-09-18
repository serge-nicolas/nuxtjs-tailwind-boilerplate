<template>
    <h1>Hello Nuxt!</h1>
    <h2>Welcome to Nuxt!</h2>
    <div class="flex flex-col gap-4 items-start with-border with-padding">
        <CustomButton size="small">Home</CustomButton>
        <CustomButton variant="secondary">Secondary</CustomButton>
        <CustomButton size="large">Primary large</CustomButton>
    </div>
</template>
<script setup lang="ts">
import { CustomButton } from "@shared/components/ui";
</script>
