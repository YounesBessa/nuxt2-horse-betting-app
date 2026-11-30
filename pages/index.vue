<template>
  <div class="page">
    <h1>Paris hippiques (poneys)</h1>
    <ul>
      <li><NuxtLink to="/poney">Liste des poneys</NuxtLink></li>
      <li><NuxtLink to="/poney/add">Ajouter un poney</NuxtLink></li>
      <li><NuxtLink to="/pari/add">Ajouter un pari</NuxtLink></li>
      <li><NuxtLink to="/pari/list">Liste des paris</NuxtLink></li>
    </ul>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'IndexPage',
})
</script>
