<template>
  <div id="clavier">
    <Lettre v-for="lettre in this.lettres" :lettre="lettre" :key="lettre.cara"></Lettre>
    <div id="valider">Valider</div>
  </div>
</template>

<script>
import Lettre from "./Lettre.vue";

export default {
  name: 'Clavier',
  components: {
    Lettre
  },
  data() {
    return {
      lettres: [],
      alphabet: ['a', 'z', 'e', 'r' ,'t', 'y', 'u', 'i', 'o', 'p', 'q', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'm', 'w', 'x', 'c', 'v', 'b', 'n']
    }
  },
  mounted() {
    this.alphabet.forEach(l => {
      this.lettres.push({"cara": l, "etat": Math.floor(Math.random() * 4)});
    });
  },
  methods: {
    initialiser() {
      this.lettres.forEach(lettre => {
        lettre.etat = 0
      });
    }
  }
}
</script>

<style>
#clavier {
  display: flex;
  flex-direction: row;
  justify-content: center;
  flex-wrap: wrap;
  width: 450px;
  gap: 3px;
}

#valider {
  padding: 10px;
  background-color: teal;
  color: white;
  font-size: 20px;
  font-weight: bold;
  border-radius: 5px;
  text-align: center;
}
</style>
