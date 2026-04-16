<script setup>
//import { computed } from 'vue';

defineProps({
  card: Object
})
// const isExpired = computed(() => {
//   if (!props.card?.expiry_date) return false;
//   return new Date(props.card.expiry_date) < new Date();
// });
</script>

<template>
  <div class="card col-12 col-sm-6 col-md-4 col-lg-3 text-center">
    <h5 class="card-title ">{{ card.owner_name }}</h5>
    <p class="card-text">{{ card.phone_number }}</p>
    <p class="card-text">{{ card.status }}</p>

    <button @click="validateCard">
    Egyeztetés
  </button>
 
  </div>
  
</template>