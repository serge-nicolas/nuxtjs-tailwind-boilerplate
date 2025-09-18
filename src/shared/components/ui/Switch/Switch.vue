<script setup lang="ts">
import { ref, watch, defineEmits, defineModel } from "vue";

const { modelValue } = defineProps<{ modelValue?: boolean }>();
console.log("switchProp", modelValue);

const emit = defineEmits(["update:modelValue"]);

// state
const switchValue = ref(modelValue);

watch(switchValue, async (newValue, oldValue) => {
    emit("update:modelValue", newValue);
});
</script>
<template>
    {{ switchValue }}
    <div
        class="w-14 h-8 flex items-center bg-gray-300 rounded-full p-1 duration-300 cursor-pointer"
        :class="{ 'bg-green-500': switchValue }"
        :aria-checked="switchValue"
        @click="switchValue = !switchValue"
    >
        <div
            class="bg-white w-6 h-6 rounded-full shadow-md transform duration-300"
            :class="{ 'translate-x-6': switchValue }"
        />
    </div>
</template>
