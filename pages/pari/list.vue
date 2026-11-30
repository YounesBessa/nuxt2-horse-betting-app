<template>
  <div class="page">
    <h1>Liste des paris</h1>
    <NuxtLink to="/pari/add">Ajouter un pari</NuxtLink>
    <p v-if="!bets.length">Aucun pari pour le moment.</p>
    <table v-else>
      <thead>
        <tr>
          <th>#</th>
          <th>Poney</th>
          <th>Mise</th>
          <th>Cote</th>
          <th>Gain potentiel</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="bet in bets" :key="bet.id">
          <td>{{ bet.id }}</td>
          <td><NuxtLink :to="`/poney/${bet.poneyId}`">{{ bet.poneyName }}</NuxtLink></td>
          <td>{{ bet.amount }}</td>
          <td>{{ bet.odds }}</td>
          <td>{{ bet.gain }}</td>
        </tr>
      </tbody>
    </table>
    <NuxtLink to="/">Accueil</NuxtLink>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import PoneyService from '@/plugins/services/PoneyService'

export default Vue.extend({
  name: 'BetListPage',
  data() {
    return {
      bets: PoneyService.getBets()
    }
  }
})
</script>
