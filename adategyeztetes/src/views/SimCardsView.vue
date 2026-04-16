<script setup>
import { useDataStore } from '@/stores/data';
import SimCard from '@/components/SimCard.vue';
import StatusFilter from '@/components/StatusFilter.vue';
const data = useDataStore()
</script>

<template>
  <StatusFilter />
  <div class="row">
    <SimCard v-for="c in data.filteredCards" :key="c.id" :card="c"/>
  </div>
</template>
