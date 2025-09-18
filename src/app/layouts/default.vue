<script setup lang="ts">
import TopBar from "@components/TopBar/ui.vue";
</script>

<template>
    <div class="default-layout">
        <TopBar />
        <div class="content">
            <slot />
        </div>
    </div>
</template>

<style scoped>
@import "./DefaultLayout.scss";
</style>
