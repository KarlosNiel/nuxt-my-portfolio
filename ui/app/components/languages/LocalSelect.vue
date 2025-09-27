<script setup lang="ts">
    import { en } from '@nuxt/ui/locale'
    

    const locale = ref('en')
</script>

<template>
    <U v-model="locale" :locales="[en]" />
</template> 