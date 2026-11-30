<template>
  <div class="page">
    <h1>Ajouter un pari</h1>
    <form @submit.prevent="createBet">
      <label for="poney">Poney</label>
      <select id="poney" v-model="poney" required>
      <option :value="null" disabled>Veuillez selectionner un poney</option>
      <option v-for="p in poneys" :key="p.id" :value="p">
        {{ p.name }} (cote {{ p.odds }})
      </option>
      </select>
      <label for="bet">Mise</label>
      <input id="bet" v-model.number="bet" type="number" min="1" required />
      <span class="gain">Gain potentiel : {{ gain }}</span>
      <button type="submit">Parier</button>
      <NuxtLink to="/poney">Retour</NuxtLink>
    </form>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import PoneyService, { Poney } from '@/plugins/services/PoneyService'

export default Vue.extend({
  name: 'AddBetPage',
  data(): { poneys: Poney[], poney: Poney | null, bet: number } {
    return {
      poneys: PoneyService.getPoneys(),
      poney: null,
      bet: 0
    }
  },
  computed: {
    gain(): number {
      return this.poney ? this.bet * this.poney.odds : 0;
    }
  },
  methods: {
    createBet(){
      if (!this.poney || this.bet <= 0) return;
      PoneyService.addBet(this.poney, this.bet);
      this.$router.push('/pari/list');
    }
   }

})
</script>
