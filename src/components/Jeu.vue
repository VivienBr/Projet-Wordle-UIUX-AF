<template>
  <div>
    <Saisie @validerMot="validerMot" />
  </div>
</template>

<script>
import Mot from "./Mot.vue";
import Saisie from "./Saisie.vue";
import Chrono from "./Chrono.vue";

export default {
  name: 'Jeu',
  components: {
    Mot,
    Saisie,
    Chrono
  }
}
</script>

<style>
</style>
