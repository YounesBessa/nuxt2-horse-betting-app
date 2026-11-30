<template>
  <div class="page">
    <h1>Ajouter un poney</h1>
    <form @submit.prevent="createPoney">
      <label for="name">Nom</label>
      <input id="name" v-model="name" type="text" required />
      <label for="color">Couleur</label>
      <input id="color" v-model="color" type="text" />
      <label for="odds">Cote</label>
      <input id="odds" v-model.number="odds" type="number" min="0" step="0.1" />
      <button type="submit">Ajouter</button>
      <NuxtLink to="/poney">Retour</NuxtLink>
    </form>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import PoneyService from '@/plugins/services/PoneyService'

export default Vue.extend({
  name: 'AddPoneyPage',
  data(){
    return {
      name: '',
      color: '',
      odds: 0
    }
  },
  methods: {
    createPoney(){
      const poney = {
        name: this.name,
        color: this.color,
        odds: this.odds
      }
      PoneyService.addPoney(poney);
      this.$router.push('/poney');
    }
   }

})
</script>
