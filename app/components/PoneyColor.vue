<template>
  <span class="color">
    <i :style="{ background: COLORS[color] ?? '#ccc' }" />{{ color }}
  </span>
</template>

<script setup lang="ts">
defineProps<{ color: string }>()
</script>

<style scoped>
.color {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
i {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: 1px solid rgba(0, 0, 0, 0.2);
  display: inline-block;
}
</style>
