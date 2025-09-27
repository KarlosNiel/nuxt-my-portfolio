<script setup lang="ts">
    import FeaturedProjectCard from '~/components/home/cards/projects/FeaturedProjectCard.vue'

    const items = [
        {
            title: 'UStore E-commerce',
            subtitle: 'E-commerce project make with Next.js and Tailwindcss',
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam sed quam vel orci condimentum ultrices a a dolor. Mauris a volutpat ipsum. Sed finibus leo non est congue sagittis.',
            tags: [
                { label: 'Next.js', color: 'success' as 'success' },
                { label: 'Tailwindcss', color: 'success' as 'success' },
                { label: 'TypeScript', color: 'success' as 'success' }
            ]
        },
        {
            title: 'UStore E-commerce',
            subtitle: 'E-commerce project make with Next.js and Tailwindcss',
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam sed quam vel orci condimentum ultrices a a dolor. Mauris a volutpat ipsum. Sed finibus leo non est congue sagittis.',
            tags: [
                { label: 'Next.js', color: 'success' as 'success' },
                { label: 'Tailwindcss', color: 'success' as 'success' },
                { label: 'TypeScript', color: 'success' as 'success' }
            ]
        },
        {
            title: 'UStore E-commerce',
            subtitle: 'E-commerce project make with Next.js and Tailwindcss',
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam sed quam vel orci condimentum ultrices a a dolor. Mauris a volutpat ipsum. Sed finibus leo non est congue sagittis.',
            tags: [
                { label: 'Next.js', color: 'success' as 'success' },
                { label: 'Tailwindcss', color: 'success' as 'success' },
                { label: 'TypeScript', color: 'success' as 'success' },
            ]
        }
    ]
</script>

<template>
    <section class="max-w-[65%] mx-auto flex flex-col py-8 pb-14">
        <p class="text-2xl font-bold pl-2">Featured Projects</p>
        <UCarousel v-slot="{ item }" dots :items="items" :ui="{item: 'basis-1/2'}" >    
            <FeaturedProjectCard 
                :title="item.title" 
                :subtitle="item.subtitle" 
                :description="item.description" 
                :tags="item.tags"
                class=""
            />
        </UCarousel> 
    </section>
</template>