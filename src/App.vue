<template>
<nav>  
  <router-link to="/">Home</router-link>
  <router-link to="/">About</router-link>
  <router-link to="/">Projects</router-link>
</nav>
<router-view/>
</template>
<style>
nav{
  display: flex;
  gap: 15px;
  padding: 10px;
}
.router-link-active{
  color:red;
  font-weight:bold;
}
</style>