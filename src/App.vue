<template>
  <div style="text-align: left; width: 400px">
    <Game />
  </div>
</template>

<script>
import Game from "./components/Game.vue";
import Statistiques from "./components/Statistiques.vue";

export default {
  name: 'App',
  components: {
    Game,
    Statistiques
  }
}
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
  background-color: seashell;
  width: 100%;
  height: 100%;
}

.cliquable {
  cursor: pointer;
}

.cliquable:hover {
  opacity: 0.85;
}
</style>
