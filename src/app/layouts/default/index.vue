<script setup lang="ts">
document.documentElement.setAttribute("data-theme", "dark");
</script>

<template>
    <div class="default-layout overflow-hidden">
        <div class="flex flex-row gap-4 overflow-hidden">


            <div class="content overflow-hidden">
                <slot />
            </div>
        </div>
    </div>
</template>

<style scoped>
@import "./DefaultLayout.scss";
</style>

<style>
@import "tailwindcss";
@import "@shared/css/texts.scss";
@import "@shared/css/theme.scss";
@import "@shared/css/utilities.scss";
</style>
