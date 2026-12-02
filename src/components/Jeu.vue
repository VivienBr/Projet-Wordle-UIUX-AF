<template>
  <div>
    <Mot v-for="mot in mots_valides" :mot="mot" />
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
  },
  data() {
    return {
      mot_a_deviner: "",
      mots_valides: []
    }
  },
  methods: {
    validerMot(mot) {
      this.mots_valides.push(mot);
    }
  }
}
</script>

<style>
</style>
