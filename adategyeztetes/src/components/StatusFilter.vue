<script setup>
  import { ref } from 'vue';
  import { useDataStore } from '@/stores/data';

  const data = useDataStore()
  const status = ref(['expired','action_required','pending','verified'])
  const selectedStatus = ref()
  const statusColors = {
  verified: 'green',
  expired: 'red',
  pending: 'orange',
  action_required: 'purple'
}
</script>

<template>
  <select v-model="selectedStatus" @change="data.filterByStatus(selectedStatus)"
  :style="{ backgroundColor: statusColors[selectedStatus] || 'white', color: 'black' }">
    <option value="undefined"  >Válasszon!</option>
    <option v-for="(s, index) in status" :key="index" :value="s" >{{ s }}</option>
  </select>
</template>
