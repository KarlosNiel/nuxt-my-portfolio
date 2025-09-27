import type { DropdownMenuItem } from '@nuxt/ui'

export const NavItemsDropdown = <DropdownMenuItem[]>([
    {
        label: 'Home',
        icon: 'i-lucide-home',
        to: '/',
    },
    {
        label: 'Skills',
        icon: 'i-lucide-star',
        to: '/',
    },
    {
        label: 'Projects',
        icon: 'i-lucide-folder-code',
        to: '/',
        content: {
            align: 'end',
            side: 'bottom',
            sideOffset: 8
        },
        children: [
            {
                label: 'Django',

            },
            {
                label: 'Next.js'
            }
        ]
    },
    {
        label: 'Contact',
        icon: 'i-lucide-phone',
        to: '/',
    }
])