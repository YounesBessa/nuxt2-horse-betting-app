<template>
  <div class="detail">
    <NuxtLink to="/poney" class="back">← Tous les poneys</NuxtLink>
    <div class="card">
      <h1>{{ poney.name }}</h1>
      <p class="subtitle">Poney n°{{ poney.id }}</p>
      <dl>
        <div>
          <dt>Robe</dt>
          <dd><PoneyColor :color="poney.color" /></dd>
        </div>
        <div>
          <dt>Cote</dt>
          <dd>{{ poney.odds }}</dd>
        </div>
        <div>
          <dt>Chance de victoire</dt>
          <dd>{{ chance }} %</dd>
        </div>
        <div>
          <dt>Paris placés</dt>
          <dd>{{ store.betCount(poney.id) }}</dd>
        </div>
        <div>
          <dt>Victoires</dt>
          <dd>{{ poney.wins }} / {{ store.races.length }} courses</dd>
        </div>
      </dl>
      <NuxtLink :to="`/pari/add?poney=${poney.id}`" class="btn"
        >Parier sur {{ poney.name }}</NuxtLink
      >
    </div>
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

// Same weights as the race: chance ∝ 1 / odds
const chance = computed(() => {
  const total = store.poneys.reduce((sum, p) => sum + 1 / p.odds, 0)
  return Math.round((1 / poney.value.odds / total) * 100)
})
</script>

<style scoped>
.detail {
  max-width: 560px;
}
.back {
  display: inline-block;
  margin-bottom: 12px;
  text-decoration: none;
}
dl {
  margin: 0 0 20px;
}
dl div {
  display: flex;
  justify-content: space-between;
  padding: 10px 0;
  border-bottom: 1px solid var(--border);
}
dt {
  color: var(--muted);
}
dd {
  margin: 0;
  font-weight: 600;
}
</style>
