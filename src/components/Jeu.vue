<template>
  <div style="text-align: left; width: 400px">
    <Clavier />
  </div>
</template>

<script>
import Mot from "./Mot.vue";
import Saisie from "./Saisie.vue";
import Clavier from "./Clavier.vue";
import Chrono from "./Chrono.vue";

export default {
  name: 'Jeu',
  components: {
    Mot,
    Saisie,
    Clavier,
    Chrono
  }
}
</script>

<style>
</style>
