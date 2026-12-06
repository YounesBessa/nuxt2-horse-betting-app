<template>
  <div class="narrow">
    <h1>Parier</h1>
    <p class="subtitle">
      Solde disponible : <strong>{{ formatEuro(store.balance) }}</strong>
    </p>
    <form class="card" novalidate @submit.prevent="createBet">
      <p v-if="error" class="error" role="alert">{{ error }}</p>
      <div class="field">
        <label for="poney">Poney</label>
        <select id="poney" v-model="poneyId" required>
          <option :value="null" disabled>Choisissez un poney</option>
          <option v-for="p in store.poneys" :key="p.id" :value="p.id">
            {{ p.name }} (cote {{ p.odds }})
          </option>
        </select>
      </div>
      <div class="field">
        <label for="bet">Mise (€)</label>
        <input
          id="bet"
          v-model.number="amount"
          type="number"
          min="1"
          step="1"
          :max="store.balance"
          required
        />
        <div class="quick">
          <button
            v-for="v in [5, 10, 20]"
            :key="v"
            type="button"
            class="btn secondary"
            @click="amount = v"
          >
            {{ v }} €
          </button>
        </div>
      </div>
      <p class="gain">
        Gain potentiel : <strong>{{ formatEuro(gain) }}</strong>
      </p>
      <div class="form-actions">
        <button type="submit" class="btn" :disabled="store.balance <= 0">
          Valider le pari
        </button>
        <NuxtLink to="/poney">Annuler</NuxtLink>
      </div>
      <p v-if="store.balance <= 0" class="hint">
        Solde épuisé : utilisez « Réinitialiser » en bas de page pour
        recommencer avec 100 €.
      </p>
    </form>
  </div>
</template>

<script setup lang="ts">
const store = usePoneyStore()
const route = useRoute()

const preselected = Number(route.query.poney)
const poneyId = ref<number | null>(
  store.getPoney(preselected) ? preselected : null,
)
const amount = ref(10)
const error = ref<string | null>(null)

const gain = computed(() => {
  const poney = poneyId.value ? store.getPoney(poneyId.value) : undefined
  return poney ? potentialGain(amount.value || 0, poney.odds) : 0
})

async function createBet() {
  if (!poneyId.value) {
    error.value = 'Choisissez un poney.'
    return
  }
  try {
    store.addBet(poneyId.value, amount.value)
    await navigateTo('/pari/list')
  } catch (e) {
    error.value = (e as Error).message
  }
}
</script>

<style scoped>
.narrow {
  max-width: 520px;
}
.quick {
  display: flex;
  gap: 8px;
  margin-top: 8px;
}
.quick .btn {
  padding: 4px 12px;
  font-size: 0.85rem;
}
.gain {
  font-size: 1.05rem;
  background: var(--green-100);
  padding: 10px 14px;
  border-radius: 8px;
  margin: 0 0 16px;
}
</style>
