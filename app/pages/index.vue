<template>
  <div>
    <h1>Paris hippiques… avec des poneys</h1>
    <p class="subtitle">
      Choisissez un poney, misez, lancez la course : les gains dépendent de la
      cote.
    </p>

    <div class="stats">
      <div class="card stat">
        <span>Solde</span><strong>{{ formatEuro(store.balance) }}</strong>
      </div>
      <div class="card stat">
        <span>Paris en cours</span
        ><strong>{{ store.pendingBets.length }}</strong>
      </div>
      <div class="card stat">
        <span>Mise en jeu</span><strong>{{ formatEuro(staked) }}</strong>
      </div>
      <div class="card stat">
        <span>Courses disputées</span><strong>{{ store.races.length }}</strong>
      </div>
    </div>

    <div class="grid steps">
      <NuxtLink to="/poney" class="card step">
        <b>1. Les poneys</b>
        <span>Consultez les cotes et l'historique de chaque poney.</span>
      </NuxtLink>
      <NuxtLink to="/pari/add" class="card step">
        <b>2. Parier</b>
        <span>Misez sur un poney : gain = mise × cote s'il gagne.</span>
      </NuxtLink>
      <NuxtLink to="/course" class="card step">
        <b>3. La course</b>
        <span>Lancez la course : les paris en cours sont réglés.</span>
      </NuxtLink>
    </div>

    <section v-if="store.lastRace" class="card last-race">
      <h2>Dernière course</h2>
      <p>
        Victoire de <strong>{{ store.lastRace.winnerName }}</strong> ·
        {{ store.lastRace.settledBets }} pari(s) réglé(s) · gains versés :
        {{ formatEuro(store.lastRace.payout) }}
      </p>
    </section>
  </div>
</template>

<script setup lang="ts">
const store = usePoneyStore()
const staked = computed(() =>
  store.pendingBets.reduce((sum, bet) => sum + bet.amount, 0),
)
</script>

<style scoped>
.stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}
.stat span {
  display: block;
  color: var(--muted);
  font-size: 0.85rem;
}
.stat strong {
  font-size: 1.5rem;
  font-variant-numeric: tabular-nums;
}
.step {
  text-decoration: none;
  color: inherit;
  display: flex;
  flex-direction: column;
  gap: 4px;
  transition: border-color 0.15s;
}
.step:hover {
  border-color: var(--green-500);
}
.step b {
  color: var(--green-700);
}
.step span {
  color: var(--muted);
  font-size: 0.95rem;
}
.last-race {
  margin-top: 24px;
}
.last-race p {
  margin: 0;
}
@media (max-width: 720px) {
  .stats {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
