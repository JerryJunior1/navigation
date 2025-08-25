<script setup>


</script>

<template>


  <div>
    <h1>Home</h1>
    <!-- <img src="https://unsplash.it/1080/720" alt=""> -->
    <div class="but">
      <button @click="$router.push('/user/Tiburce')">Voir mon profil</button>
      <button @click="$router.replace('/user/guest')">Accéder anonymement</button>
    </div>



  </div>

</template>

<style scoped>
.but {
  margin: 23px;


}
</style>