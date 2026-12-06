<template>
  <div>
    <div class="page-head">
      <div>
        <h1>La course</h1>
        <p class="subtitle">
          {{ store.pendingBets.length }} pari(s) en jeu ·
          {{ formatEuro(staked) }} misés. Le gagnant est tiré au sort, chaque
          poney ayant une chance proportionnelle à 1 / cote.
        </p>
      </div>
      <button
        type="button"
        class="btn gold"
        :disabled="phase === 'running' || store.poneys.length < 2"
        @click="start"
      >
        {{ phase === 'done' ? 'Nouvelle course' : 'Lancer la course' }}
      </button>
    </div>

    <section class="card track" aria-label="Piste">
      <div v-for="(poney, lane) in store.poneys" :key="poney.id" class="lane">
        <span class="lane-name">{{ lane + 1 }}. {{ poney.name }}</span>
        <div class="lane-track">
          <span
            class="runner"
            :style="runnerStyle(poney.id)"
            :class="{ winner: phase === 'done' && race?.winnerId === poney.id }"
          >
            <i :style="{ background: COLORS[poney.color] ?? '#999' }" />
            <b v-if="phase === 'done'">{{ position(poney.id) }}</b>
          </span>
        </div>
      </div>
      <div class="finish" aria-hidden="true" />
    </section>

    <section
      v-if="phase === 'done' && race"
      class="card result"
      role="status"
      aria-live="polite"
    >
      <h2>Victoire de {{ race.winnerName }} !</h2>
      <p v-if="race.settledBets">
        {{ race.settledBets }} pari(s) réglé(s) :
        <strong v-if="race.payout > 0"
          >{{ formatEuro(race.payout) }} de gains crédités.</strong
        >
        <span v-else>aucun pari gagnant cette fois.</span>
        Nouveau solde : {{ formatEuro(store.balance) }}.
      </p>
      <p v-else>Aucun pari n'était en jeu pour cette course.</p>
      <NuxtLink to="/pari/list">Voir mes paris</NuxtLink>
    </section>

    <section v-if="store.races.length" class="history">
      <h2>Historique</h2>
      <div class="card table-wrap">
        <table>
          <thead>
            <tr>
              <th>Course</th>
              <th>Gagnant</th>
              <th class="num">Paris réglés</th>
              <th class="num">Gains versés</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="r in store.races.slice(0, 10)" :key="r.id">
              <td>n°{{ r.id }}</td>
              <td>{{ r.winnerName }}</td>
              <td class="num">{{ r.settledBets }}</td>
              <td class="num">{{ formatEuro(r.payout) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import type { Race } from '~/utils/betting'

const store = usePoneyStore()
const phase = ref<'idle' | 'running' | 'done'>('idle')
const ranking = ref<number[]>([])
const race = ref<Race | null>(null)
const BASE_MS = 2200
const GAP_MS = 300

const staked = computed(() =>
  store.pendingBets.reduce((sum, bet) => sum + bet.amount, 0),
)

const position = (id: number) => ranking.value.indexOf(id) + 1

function runnerStyle(id: number) {
  if (phase.value === 'idle') return { left: '0%' }
  const rank = ranking.value.indexOf(id)
  return {
    left: 'calc(100% - 28px)',
    transitionDuration: `${BASE_MS + rank * GAP_MS}ms`,
  }
}

let timer: ReturnType<typeof setTimeout> | undefined

async function start() {
  // Back to the start line first, then run.
  phase.value = 'idle'
  race.value = null
  await nextTick()
  await new Promise((resolve) => requestAnimationFrame(resolve))
  ranking.value = runRace(store.poneys)
  phase.value = 'running'
  timer = setTimeout(
    () => {
      race.value = store.startRace(undefined, ranking.value)
      phase.value = 'done'
    },
    BASE_MS + (ranking.value.length - 1) * GAP_MS + 100,
  )
}

onBeforeUnmount(() => clearTimeout(timer))
</script>

<style scoped>
.track {
  position: relative;
  padding: 16px 20px;
  background: linear-gradient(#f4efe2, #efe6d0);
}
.lane {
  display: grid;
  grid-template-columns: 130px 1fr;
  align-items: center;
  gap: 12px;
  padding: 6px 0;
  border-bottom: 1px dashed #d8ccb0;
}
.lane:nth-last-child(2) {
  border-bottom: 0;
}
.lane-name {
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.lane-track {
  position: relative;
  height: 32px;
}
.runner {
  position: absolute;
  top: 2px;
  left: 0;
  display: flex;
  align-items: center;
  gap: 4px;
  transition-property: left;
  transition-timing-function: cubic-bezier(0.45, 0.05, 0.35, 1);
}
.runner i {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 3px solid #fff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
}
.runner b {
  position: absolute;
  right: 34px;
  font-size: 0.85rem;
  color: var(--muted);
}
.runner.winner i {
  border-color: var(--gold);
  box-shadow: 0 0 0 3px rgba(224, 165, 38, 0.35);
}
.runner.winner b {
  color: var(--text);
}
.finish {
  position: absolute;
  top: 0;
  bottom: 0;
  right: 54px;
  width: 6px;
  background: repeating-linear-gradient(#222 0 6px, #fff 6px 12px);
  opacity: 0.6;
}
.result {
  margin-top: 20px;
  border-color: var(--gold);
}
.result p {
  margin: 0 0 8px;
}
.history {
  margin-top: 28px;
}
@media (max-width: 560px) {
  .lane {
    grid-template-columns: 90px 1fr;
  }
}
</style>
