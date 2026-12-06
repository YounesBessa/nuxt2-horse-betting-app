<template>
  <div class="page">
    <h1>Liste des poneys</h1>
    <NuxtLink to="/poney/add">Ajouter</NuxtLink>
    <NuxtLink to="/pari/add">Parier</NuxtLink>
    <ul>
      <li v-for="poney in store.poneys" :key="poney.id">
        <NuxtLink :to="`/poney/${poney.id}`">
          {{ poney.name }}
        </NuxtLink>
      </li>
    </ul>
    <NuxtLink to="/">Accueil</NuxtLink>
  </div>
</template>

<script setup lang="ts">
const store = usePoneyStore()
</script>
