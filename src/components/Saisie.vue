<template>
  <div id="saisie">
    <div id="input">
      <Lettre v-for="lettre in this.lettres" :lettre="lettre" />
    </div>
    <Clavier @clicLettre="clicLettreClavier" @validerMot="validerMot" @effacerLettre="effacerLettre" />
  </div>
</template>

<script>
import Lettre from './Lettre.vue';
import Clavier from './Clavier.vue';

export default {
  name: 'Saisie',
  components: {
    Lettre,
    Clavier
  },
  data() {
    return {
      lettres: [],
      mot: "",
      id_curseur: 0
    }
  },
  mounted() {
    for (let i=0; i<5; i++) {
      this.lettres.push({"cara": "", "etat": 0, "cliquable": false});
    }
  },
  methods: {
    reinitialiserSaisie() {
      this.lettres.forEach(lettre => {
        lettre.cara = "";
        lettre.etat = 0;
      });
      this.mot = "";
      this.id_curseur = 0;
    },
    clicLettreClavier(lettre) {
      if (this.id_curseur < 5) {
        this.lettres[this.id_curseur].cara = lettre.cara;
        this.id_curseur += 1;
        this.mot += lettre.cara.toLowerCase();
      }
    },
    validerMot() {
      // ajouter le test avec l'api et le changement d'état des lettres
      console.log(this.mot);
      const copieLettres = this.lettres.map(lettre => ({ ...lettre }));
      this.$emit("validerMot", copieLettres);
      this.reinitialiserSaisie();
    },
    effacerLettre() {
      if (this.mot.length > 0) {
        this.id_curseur -= 1;
        this.lettres[this.id_curseur].cara = "";
        this.mot = this.mot.substring(0, this.mot.length - 1);
      }
    }
  }
}
</script>
<style>
#saisie {
  display: flex;
  flex-direction: column;
  gap: 50px;
}

#input {
  display: flex;
  flex-direction: row;
  justify-content: center;
  width: 450px;
  gap: 10px;
}

#input .lettre {
  background-color: white;
  border: 1px solid black;
  color: black;
}
</style>