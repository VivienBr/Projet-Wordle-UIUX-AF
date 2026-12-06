<template>
  <div :class="`lettre etat${lettre.etat} ${lettre.cliquable ? 'cliquable' : ''}`" @click="clicLettre">{{ lettre.cara }}</div>
</template>

<script>

export default {
  name: 'Lettre',
  props: {
    lettre: {
      type: Object,
      required: true
    }
  },
  methods: {
    clicLettre() {
      if (this.lettre.cliquable) {
        this.$emit('clicLettre', this.lettre);
      }
    }
  }
}
</script>

<style>
.lettre {
  padding: 10px;
  background-color: dimgray;
  color: white;
  font-size: 20px;
  font-weight: bold;
  border-radius: 5px;
  width: 35px;
  height: 25px;
  text-align: center;
  display: flex;
  justify-content: center;
  align-items: center;
  text-transform: uppercase;
}

.etat0 {
  background-color: dimgray;
}

.etat1 {
  background-color: silver;
}

.etat2 {
  background-color: goldenrod;
}

.etat3 {
  background-color: forestgreen;
}
</style>

/**
Etats de lettre : 
  0 = neutre
  1 = mauvaise
  2 = bonne mais mauvaise place
  3 = bonne et bonne place
*/