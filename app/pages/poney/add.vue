<template>
  <div class="page">
    <h1>Ajouter un poney</h1>
    <form @submit.prevent="createPoney">
      <label for="name">Nom</label>
      <input id="name" v-model="name" type="text" required />
      <label for="color">Couleur</label>
      <input id="color" v-model="color" type="text" />
      <label for="odds">Cote</label>
      <input id="odds" v-model.number="odds" type="number" min="0" step="0.1" />
      <button type="submit">Ajouter</button>
      <NuxtLink to="/poney">Retour</NuxtLink>
    </form>
  </div>
</template>

<script setup lang="ts">
const store = usePoneyStore()

const name = ref('')
const color = ref('')
const odds = ref(0)

async function createPoney() {
  store.addPoney({
    name: name.value,
    color: color.value,
    odds: odds.value,
  })
  await navigateTo('/poney')
}
</script>
