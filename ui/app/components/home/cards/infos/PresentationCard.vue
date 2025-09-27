<script setup lang="ts">
</script>

<template>
    <div class="bg-[#020420] py-8">
        <UCard class="w-full mx-auto flex justify-evenly items-center bg-[#020420] max-w-[75%] ring-0 border-none shadow-none md:flex-row flex-col-reverse">
            
            <template #header>
                <div class="flex flex-col gap-2.5 max-w-150">
                    <div class="lg:text-left text-center">
                        <p class="text-2xl font-bold">Hello, i'm Carlos</p>
                        <p class="font-semibold">Web Developer</p> 
                    </div>
                    <p class="text-sm sm:text-md sm:text-left text-center">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla at ullamcorper purus, vitae varius risus. Cras in elit leo. Nunc ac ante sed nulla auctor placerat.
                    </p>
                    <div class="flex flex-row items-center gap-2 sm:justify-start justify-center">
                        <p class="text-sm">Follow me on:</p>                        
                        <UIcon name="i-devicon:linkedin" class="size-5"/>
                        <UIcon name="i-ri:github-fill" class="size-5"/>

                    </div>
                    <div class="flex flex-col sm:flex-row items-center sm:justify-start justify-center gap-2">
                        <p class="text-sm text-nowrap ">My current stack: </p>
                        <div class="flex gap-2">                        
                            <UIcon name="i-logos:python" class="size-5" />                        
                            <UIcon name="i-skill-icons:typescript" class="size-5" />                          
                            <UIcon name="i-skill-icons:django" class="size-5" />                         
                            <UIcon name="i-devicon:nextjs" class="size-5" />   
                            <UIcon name="i-logos:tailwindcss-icon" class="size-5" /> 
                        </div>
                    </div>
                </div>
            </template>

            <template #footer>
                <img class=" rounded-2xl w-60 min-w-50 " src="/assets/images/Captura de tela 2025-09-24 110611.png">
            </template>
        </UCard>
    </div>




</template>