<script setup lang="ts">
import { registrationData } from "../model/registration-schema";
function validate(formData) {
    const data = Object.fromEntries(formData.entries());
    try {
        registrationData.parse(data);
    } catch (error) {
        console.error(error);
    }
}
</script>

<template>
    <form @submit="validate">
        <label htmlFor="email">E-mail</label>
        <input id="email" name="email" required />

        <label htmlFor="password">Password (min. 6 characters)</label>
        <input id="password" name="password" type="password" required />

        <label htmlFor="confirmPassword">Confirm password</label>
        <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            required
        />
    </form>
</template>

<script>
export default {
    name: "RegistrationPage",
};
</script>
