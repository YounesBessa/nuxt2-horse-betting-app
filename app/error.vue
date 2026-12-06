<template>
  <NuxtLayout>
    <div class="card empty">
      <h1>{{ error?.statusCode === 404 ? 'Page introuvable' : 'Erreur' }}</h1>
      <p>
        {{
          error?.statusCode === 404
            ? "Ce poney ou cette page n'existe pas."
            : error?.message
        }}
      </p>
      <button type="button" class="btn" @click="clearError({ redirect: '/' })">
        Retour à l'accueil
      </button>
    </div>
  </NuxtLayout>
</template>

<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps<{ error: NuxtError }>()
</script>
