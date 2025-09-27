<script lang="ts" setup>
    import type { BadgeProps } from '@nuxt/ui'

    interface Props {
        title: string,
        subtitle?: string,
        description: string
        tags: BadgeProps[]
    }

    const props = defineProps<Props>()

</script>

<template>
    <div>
        <UCard class="m-2">
            <template #default>
                <section class="flex flex-col gap-1 ">
                    <div v-if="props.tags && props.tags.length" class="flex flex-row gap-2 flex-wrap">
                        <UBadge 
                            v-for="tag in props.tags"
                            :key="tag.label"
                            :label="tag.label"
                            :color="tag.color"
                        />
                </div>

                <p class="text-2xl font-bold">{{ props.title }}</p>
                <p class="font-semibold">{{ props.subtitle }}</p>
                <p class="text-sm">{{ props.description }}</p>
                </section>
                
            </template>
        </UCard>
    </div>


</template>