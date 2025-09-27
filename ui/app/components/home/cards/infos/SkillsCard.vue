<script setup lang="ts">
    import type { AccordionItem } from '@nuxt/ui';

    
    const items = ref<AccordionItem[]>([
        {
            label: 'Frontend',
            icon: 'i-carbon:cics-program',
            content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam sed quam vel orci condimentum ultrices a a dolor. Mauris a volutpat ipsum. Sed finibus leo non est congue sagittis.'
        },
        {
            label: 'Backend',
            icon: 'i-ant-design:code-filled',
            content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam sed quam vel orci condimentum ultrices a a dolor. Mauris a volutpat ipsum. Sed finibus leo non est congue sagittis.'

        },
        {
            label: 'Database',
            icon: 'i-eos-icons:database',
            content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam sed quam vel orci condimentum ultrices a a dolor. Mauris a volutpat ipsum. Sed finibus leo non est congue sagittis.'

        }
    ])

</script>

<template>
    <div class="bg-[#020420] py-8">
        <UCard class="flex flex-row max-w-[75%] mx-auto items-center justify-evenly ring-0 bg-[#020420]">
            <template #header>
                <div class="flex flex-col max-w-150">
                    <p class="text-2xl font-bold">My Skills</p>
                    <p class="font-semibold">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla at ullamcorper purus, vitae varius risus.</p>
                    <UAccordion :items="items" />
                </div>

            </template>

            <template #footer>
                <img class="w-60 min-w-50 rounded-2xl" src="/assets/images/codigo.jpg" alt="">
            </template>
        </UCard>
    </div>
</template>