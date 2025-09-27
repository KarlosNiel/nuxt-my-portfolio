<script setup lang="ts">
    import CardPresetation from '~/components/home/cards/infos/PresentationCard.vue';
    import FormationCard from '~/components/home/cards/infos/FormationCard.vue';
    import SkillsCard from '~/components/home/cards/infos/SkillsCard.vue';
    import FeaturedCardsCarousel from '~/components/home/carousel/FeaturedCardsCarousel.vue';
</script>

<template>
    <CardPresetation />
    <FormationCard />
    <SkillsCard />
    <FeaturedCardsCarousel />
    <NuxtRouteAnnouncer />
    <NuxtWelcome />
</template>