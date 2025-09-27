<script lang="ts" setup>
  import {ref, onMounted} from 'vue'

  const isDark = ref(false)

  onMounted(() => { // * When the component finishes loading, it updates the value of isDark to reflect what is already in the html.
    isDark.value = document.documentElement.classList.contains('dark')
  })

  const toggleDarkMode = () => {
    isDark.value = !isDark.value // * Change the value.
    if (isDark.value) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }
</script>

<template>
  <UButton @click="toggleDarkMode" variant="ghost" class="rounded-full" size="xl" color="neutral">
    <UIcon v-if="isDark" name="i-lucide-sun" />
    <UIcon v-else name="i-lucide-moon" />
  </UButton>
</template>