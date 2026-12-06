<template>
  <div class="page">
    <h1>Ajouter un pari</h1>
    <form @submit.prevent="createBet">
      <label for="poney">Poney</label>
      <select id="poney" v-model="poney" required>
        <option :value="null" disabled>Veuillez selectionner un poney</option>
        <option v-for="p in store.poneys" :key="p.id" :value="p">
          {{ p.name }} (cote {{ p.odds }})
        </option>
      </select>
      <label for="bet">Mise</label>
      <input id="bet" v-model.number="bet" type="number" min="1" required />
      <span class="gain">Gain potentiel : {{ gain }}</span>
      <button type="submit">Parier</button>
      <NuxtLink to="/poney">Retour</NuxtLink>
    </form>
  </div>
</template>

<script setup lang="ts">
import type { Poney } from '~/stores/poney'

const store = usePoneyStore()

const poney = ref<Poney | null>(null)
const bet = ref(0)

const gain = computed(() => (poney.value ? bet.value * poney.value.odds : 0))

async function createBet() {
  if (!poney.value || bet.value <= 0) return
  store.addBet(poney.value.id, bet.value)
  await navigateTo('/pari/list')
}
</script>
