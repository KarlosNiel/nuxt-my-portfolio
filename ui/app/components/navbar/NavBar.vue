<script setup lang="ts">
  import { type DropdownMenuItem, type NavigationMenuItem } from '@nuxt/ui'
  import { BrandItem } from './BrandItem'
  import { NavItems } from './NavItems'
  import { NavItemsDropdown } from './dropdown/NavItemsDropdown'

  const items = ref<NavigationMenuItem[][]>([
    BrandItem,  
    NavItems,
    [
      {
        slot: 'toggle' as const
      },
      {
        slot: 'langSelect' as const
      }
    ]
  ])

  const dropdownItems = ref<DropdownMenuItem[][]>([
    NavItemsDropdown
  ])
  </script>

  <template>
    <header class="w-full">
      <div class="hidden sm:block bg-[#000118b4]" >
        <UNavigationMenu color="neutral" variant="link" :items="items" class="w-full max-w-[75%] mx-auto pb-1 ">
          <template #toggle>
            <ButtonsThemeToggleTheme />
          </template>
        </UNavigationMenu>
      </div>

      <div class="sm:hidden flex flex-row justify-between px-3 py-3">
        <p class="text-2xl font-bold">
          Carlos Daniel
        </p>

        <UDropdownMenu
          :items="dropdownItems"
          :content="{
            align: 'end',
            side: 'bottom',
            sideOffset: 8
          }"
          :ui="{
            content: 'w-48',
            itemTrailingIcon: 'rotate-90'
          }"
        >
          <UButton icon="i-lucide-menu"/>
        </UDropdownMenu>
      </div>
    </header>
  </template>
