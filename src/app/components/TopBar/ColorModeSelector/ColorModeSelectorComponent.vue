<template>
    <div class="flex flex-row items-center justify-center gap-2">
        Dark
        <Switch v-model="status" @update:model-value="status = $event" />
        Light
    </div>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import Switch from "@shared/components/ui/Switch/Switch.vue";

const status = ref(localStorage.getItem("colorMode") === "light");
document.documentElement.setAttribute("data-theme", "light");

onMounted(() => {
    console.log(
        "Mounted",
        localStorage.getItem("colorMode") === "light",
        status.value,
    );
});

watch(status, async (newValue) => {
    document.documentElement.setAttribute(
        "data-theme",
        newValue ? "light" : "dark",
    );
    localStorage.setItem("colorMode", newValue ? "light" : "dark");
    console.log("changed", newValue ? "light" : "dark");
});
</script>

<style scoped>
body {
    background-color: #fff;
    color: rgba(0, 0, 0, 0.8);
}
.dark-mode body {
    background-color: #091a28;
    color: #ebf4f1;
}
.sepia-mode body {
    background-color: #f1e7d0;
    color: #433422;
}
</style>
