<template>
  <div class="layout">
    <header class="topbar">
      <div class="container bar">
        <NuxtLink to="/" class="brand">Paris Poneys</NuxtLink>
        <nav aria-label="Navigation principale">
          <NuxtLink to="/poney">Poneys</NuxtLink>
          <NuxtLink to="/pari/add">Parier</NuxtLink>
          <NuxtLink to="/pari/list">Mes paris</NuxtLink>
          <NuxtLink to="/course">Course</NuxtLink>
        </nav>
        <span class="balance" title="Solde">{{
          formatEuro(store.balance)
        }}</span>
      </div>
    </header>
    <main class="container content">
      <slot />
    </main>
    <footer class="container footer">
      Jeu sans argent réel · données enregistrées dans ce navigateur ·
      <button type="button" class="link" @click="confirmReset">
        Réinitialiser
      </button>
    </footer>
  </div>
</template>

<script setup lang="ts">
const store = usePoneyStore()

function confirmReset() {
  if (
    confirm('Effacer les paris, les courses et remettre le solde à 100 € ?')
  ) {
    store.reset()
    navigateTo('/')
  }
}
</script>

<style scoped>
.layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
.topbar {
  background: var(--green-900);
  color: #fff;
}
.bar {
  display: flex;
  align-items: center;
  gap: 24px;
  height: 60px;
}
.brand {
  color: #fff;
  font-weight: 700;
  font-size: 1.1rem;
  text-decoration: none;
  white-space: nowrap;
}
nav {
  display: flex;
  gap: 4px;
  flex: 1;
  overflow-x: auto;
}
nav a {
  color: #cfe3d8;
  text-decoration: none;
  padding: 6px 10px;
  border-radius: 6px;
  white-space: nowrap;
}
nav a:hover,
nav a.router-link-active {
  color: #fff;
  background: rgba(255, 255, 255, 0.12);
}
.balance {
  background: var(--gold);
  color: #2a1e00;
  font-weight: 700;
  padding: 4px 12px;
  border-radius: 999px;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
.content {
  flex: 1;
  width: 100%;
  padding-top: 32px;
  padding-bottom: 32px;
}
.footer {
  color: var(--muted);
  font-size: 0.85rem;
  padding-bottom: 24px;
}
.link {
  background: none;
  border: 0;
  padding: 0;
  font: inherit;
  color: var(--green-700);
  text-decoration: underline;
  cursor: pointer;
}
@media (max-width: 640px) {
  .bar {
    flex-wrap: wrap;
    height: auto;
    padding-top: 10px;
    padding-bottom: 10px;
    gap: 8px 16px;
  }
  .brand {
    flex: 1;
  }
  nav {
    order: 3;
    flex-basis: 100%;
    margin: 0 -10px;
  }
}
</style>
