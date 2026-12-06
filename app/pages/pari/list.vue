<template>
  <div>
    <div class="page-head">
      <div>
        <h1>Mes paris</h1>
        <p class="subtitle">
          {{ store.pendingBets.length }} pari(s) en attente de la prochaine
          course.
        </p>
      </div>
      <div class="form-actions">
        <NuxtLink to="/pari/add" class="btn secondary">Nouveau pari</NuxtLink>
        <NuxtLink v-if="store.pendingBets.length" to="/course" class="btn gold"
          >Lancer la course</NuxtLink
        >
      </div>
    </div>

    <div v-if="!store.bets.length" class="card empty">
      <p>Aucun pari pour le moment.</p>
      <NuxtLink to="/pari/add" class="btn">Placer un premier pari</NuxtLink>
    </div>
    <div v-else class="card table-wrap">
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Poney</th>
            <th class="num">Mise</th>
            <th class="num">Cote</th>
            <th class="num">Gain potentiel</th>
            <th>Statut</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="bet in store.bets" :key="bet.id">
            <td>{{ bet.id }}</td>
            <td>
              <NuxtLink :to="`/poney/${bet.poneyId}`">{{
                bet.poneyName
              }}</NuxtLink>
            </td>
            <td class="num">{{ formatEuro(bet.amount) }}</td>
            <td class="num">{{ bet.odds }}</td>
            <td class="num">
              {{ formatEuro(potentialGain(bet.amount, bet.odds)) }}
            </td>
            <td>
              <span :class="['badge', bet.status]">{{
                labels[bet.status]
              }}</span>
              <span v-if="bet.raceId" class="race"
                >course {{ bet.raceId }}</span
              >
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
const store = usePoneyStore()
const labels = { pending: 'En cours', won: 'Gagné', lost: 'Perdu' }
</script>

<style scoped>
.race {
  color: var(--muted);
  font-size: 0.8rem;
  margin-left: 8px;
}
</style>
