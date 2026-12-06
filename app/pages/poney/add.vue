<template>
  <div class="narrow">
    <h1>Ajouter un poney</h1>
    <p class="subtitle">Il participera aux prochaines courses.</p>
    <form class="card" novalidate @submit.prevent="createPoney">
      <p v-if="error" class="error" role="alert">{{ error }}</p>
      <div class="field">
        <label for="name">Nom</label>
        <input id="name" v-model="name" type="text" maxlength="30" required />
      </div>
      <div class="field">
        <label for="color">Robe (couleur)</label>
        <select id="color" v-model="color">
          <option v-for="(_hex, label) in COLORS" :key="label" :value="label">
            {{ label }}
          </option>
        </select>
      </div>
      <div class="field">
        <label for="odds">Cote</label>
        <input
          id="odds"
          v-model.number="odds"
          type="number"
          :min="MIN_ODDS"
          :max="MAX_ODDS"
          step="0.1"
        />
        <p class="hint">
          Entre {{ MIN_ODDS }} et {{ MAX_ODDS }}. Une mise de 10 € rapporte
          {{ formatEuro(potentialGain(10, odds || 0)) }} si le poney gagne.
        </p>
      </div>
      <div class="form-actions">
        <button type="submit" class="btn">Ajouter</button>
        <NuxtLink to="/poney">Annuler</NuxtLink>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
const store = usePoneyStore()

const name = ref('')
const color = ref('Alezan')
const odds = ref(5)
const error = ref<string | null>(null)

async function createPoney() {
  try {
    const poney = store.addPoney({
      name: name.value,
      color: color.value,
      odds: odds.value,
    })
    await navigateTo(`/poney/${poney.id}`)
  } catch (e) {
    error.value = (e as Error).message
  }
}
</script>

<style scoped>
.narrow {
  max-width: 520px;
}
</style>
