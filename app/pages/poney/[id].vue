<template>
  <div class="page">
    <h1>Détails du poney N°{{ poney.id }}</h1>

    <p>ID: {{ poney.id }}</p>
    <p>Name: {{ poney.name }}</p>
    <p>Color: {{ poney.color }}</p>
    <p>Odds: {{ poney.odds }}</p>
    <p>Number of bets: {{ poney.betCount }}</p>

    <NuxtLink to="/poney">Retour</NuxtLink>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  // unknown ids render Nuxt's 404 page instead of crashing on an undefined poney
  validate: (route) =>
    usePoneyStore().getPoney(Number(route.params.id)) !== undefined,
})

const route = useRoute()
const store = usePoneyStore()

const poney = computed(() => store.getPoney(Number(route.params.id))!)
</script>
