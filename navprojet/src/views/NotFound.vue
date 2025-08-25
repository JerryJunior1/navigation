<script setup>
</script>
<template>
<div class="container">
    <div class="container">
    <h1 class="error-title">Erreur 404</h1>
    <p class="error-message">La page que vous recherchez n'existe pas.</p>
    <RouterLink :to="{name:'home'}" class="home-link">Retour à l'accueil</RouterLink>
  </div>
</div>
</template>
<style scoped>


.container {
  text-align: center;
  
}


</style>