<template>
  <div>
    <div class="page-head">
      <div>
        <h1>Les poneys</h1>
        <p class="subtitle">
          Plus la cote est basse, plus le poney a de chances de gagner.
        </p>
      </div>
      <NuxtLink to="/poney/add" class="btn secondary"
        >Ajouter un poney</NuxtLink
      >
    </div>

    <div class="grid">
      <article v-for="poney in sorted" :key="poney.id" class="card poney">
        <div class="top">
          <NuxtLink :to="`/poney/${poney.id}`" class="name">{{
            poney.name
          }}</NuxtLink>
          <span class="odds">cote {{ poney.odds }}</span>
        </div>
        <PoneyColor :color="poney.color" />
        <dl>
          <div>
            <dt>Paris</dt>
            <dd>{{ store.betCount(poney.id) }}</dd>
          </div>
          <div>
            <dt>Victoires</dt>
            <dd>{{ poney.wins }}</dd>
          </div>
        </dl>
        <NuxtLink :to="`/pari/add?poney=${poney.id}`" class="btn"
          >Parier sur {{ poney.name }}</NuxtLink
        >
      </article>
    </div>
  </div>
</template>

<script setup lang="ts">
const store = usePoneyStore()
const sorted = computed(() => [...store.poneys].sort((a, b) => a.odds - b.odds))
</script>

<style scoped>
.poney {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.top {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
}
.name {
  font-size: 1.2rem;
  font-weight: 700;
  text-decoration: none;
  color: var(--text);
}
.name:hover {
  color: var(--green-700);
}
.odds {
  background: var(--green-100);
  color: var(--green-700);
  font-weight: 700;
  padding: 2px 10px;
  border-radius: 999px;
  font-size: 0.9rem;
}
dl {
  display: flex;
  gap: 24px;
  margin: 0;
}
dt {
  color: var(--muted);
  font-size: 0.8rem;
}
dd {
  margin: 0;
  font-weight: 700;
}
</style>
