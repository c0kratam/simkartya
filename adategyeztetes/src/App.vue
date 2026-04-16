<script setup>
import { RouterLink, RouterView } from 'vue-router'
import axios from 'axios';
import { onMounted } from 'vue';
import { useDataStore } from './stores/data';

const data = useDataStore()
onMounted( async () =>{
  let response = await axios.get('http://localhost:3000/sim_cards')
  data.cards = data.filteredCards = response.data

})
</script>

<template>
      <div class="container">
        <nav>
          <RouterLink to="/">Home</RouterLink>
          <RouterLink to="/about">About</RouterLink>
        </nav>
            <RouterView />
      </div>
</template>
