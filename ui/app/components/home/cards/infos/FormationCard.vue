<script setup lang="ts">


</script>

<template>
    <div class="py-8">
        <UCard class="flex md:flex-row flex-col mx-auto items-center justify-evenly ring-0 max-w-[75%]">
            <template #header>
                <img class="w-60 min-w-50 rounded-2xl" src="/assets/images/unifip.png" alt="">
            </template>

            <template #footer>
                <div class="flex flex-col max-w-150 lg:text-start text-center">
                    <p class="text-2xl font-bold">My Formation</p>
                    <p class="font-semibold">I am a 5th-semester student of Systems Analysis and Development at Centro Universitário de Patos (UNIFIP).</p>
                    <p class="text-sm pt-2">
                        I was a teaching assistant for Object Oriented Programming for one year, and I am currently a teaching assistant for 
                        Web Development I. I also served as an instructor during the 4th ADS Experience event, where I delivered a workshop 
                        titled “Creating REST APIs with Django.”
                    </p>
                </div>
            </template>
        </UCard>
    </div>
    
</template>

