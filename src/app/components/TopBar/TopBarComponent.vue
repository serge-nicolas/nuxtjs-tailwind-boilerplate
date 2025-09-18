<template>
    <div class="top-bar">
        <div class="top-bar__menu">
            <div class="top-bar__menu-item">Home</div>
            <div class="top-bar__menu-item">About</div>
            <div class="top-bar__menu-item">Contact</div>
            <div class="top-bar__menu-item"><ColorModeSelector /></div>
        </div>
    </div>
</template>

<script setup lang="ts">
import ColorModeSelector from "@components/TopBar/ColorModeSelector/ColorModeSelectorComponent";
</script>

<style scoped>
@import "./TopBar.scss";
</style>
