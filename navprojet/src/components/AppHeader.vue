<template>
    <header>
      <nav class="navbar">
          <RouterLink :to="{ name: 'home' }" class="nav-link">Home</RouterLink><br>
          <RouterLink :to="{ name: 'profile' }" class="nav-link">profile</RouterLink><br>
          <RouterLink :to="{ name: 'login' }" class="nav-link">login</RouterLink><br>
          <!-- <RouterLink :to="{name :'NotFound'}">login</RouterLink><br> -->
          <RouterLink :to="{ name: 'about' }" class="nav-link">about</RouterLink><br>
          <router-link to="/user/20" class="nav-link">/user/20</router-link>
      </nav>
    </header>
</template>

<style scoped>
.navbar {
  display: flex;
  flex-direction: row;
  align-items: center;
  margin-bottom: 30px;
  gap: 12px
}

.nav-link {
  text-decoration: none;
  color: #258a57;
  font-size: 18px;
  margin: 10px 0;
  padding: 10px 20px;
  border-radius: 5px;
  background-color: #ecf0f1;
  transition: all 0.3s ease;
}

.nav-link:hover {
  background-color: #44daad;
  color: #fff;
  transform: translateY(-2px);
}
</style>