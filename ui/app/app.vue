<script setup lang="ts">
import NavBar from './components/navbar/NavBar.vue';

</script>

<template>
    <UApp>        
        <NavBar />
        <NuxtLayout>
            <NuxtPage />
        </NuxtLayout>
    </UApp>
</template>
