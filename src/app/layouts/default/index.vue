<script setup lang="ts">
import TopBar from "@components/TopBar/TopBarComponent";
import BottomBar from "@components/BottomBar/BottomBarComponent";
import LeftMenuComponent from "@components/LeftMenu/LeftMenuComponent";

document.documentElement.setAttribute("data-theme", "dark");
</script>

<template>
    <div class="default-layout">
        <TopBar />
        <div class="flex flex-row gap-4">
            <LeftMenuComponent />

            <div class="content">
                <slot />
            </div>
        </div>
        <BottomBar />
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
