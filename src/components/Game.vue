<template>
  <div>
    <Mot v-for="mot in mots_valides" :mot="mot" />
    <div id="saisie">
      <div id="input">
        <Lettre v-for="lettre in this.lettres_input" :lettre="lettre" />
      </div>
      <VirtualKeyboard v-model="this.valider_disabled" :valider_disabled="valider_disabled" @clicLettre="clicLettreClavier" @validerMot="validerMot" @effacerLettre="effacerLettre" />
  </div>
  </div>
</template>

<script>
import Mot from "./Mot.vue";
import Chrono from "./Chrono.vue";
import Lettre from './Lettre.vue';
import VirtualKeyboard from './VirtualKeyboard.vue';

export default {
  name: 'Game',
  components: {
    Mot,
    Chrono,
    Lettre,
    VirtualKeyboard
  },
  data() {
    return {
      mot_a_deviner: "",
      mots_valides: [],
      lettres_input: [],
      mot: "",
      id_curseur: 0,
      valider_disabled: true
    }
  },
  mounted() {
    for (let i=0; i<5; i++) {
      this.lettres_input.push({"cara": "", "etat": 0, "cliquable": false});
    }
  },
  methods: {
    validerMot(mot) {
      this.mots_valides.push(mot);
    },
    reinitialiserSaisie() {
      this.lettres_input.forEach(lettre => {
        lettre.cara = "";
        lettre.etat = 0;
      });
      this.mot = "";
      this.id_curseur = 0;
    },
    clicLettreClavier(lettre) {
      if (this.id_curseur < 5) {
        this.lettres_input[this.id_curseur].cara = lettre.cara;
        this.id_curseur += 1;
        this.mot += lettre.cara.toLowerCase();
        if (this.id_curseur == 5) {
          this.valider_disabled = false;
        } else {
          this.valider_disabled = true;
        }
      }
    },
    effacerLettre() {
      if (this.mot.length > 0) {
        this.id_curseur -= 1;
        this.lettres_input[this.id_curseur].cara = "";
        this.mot = this.mot.substring(0, this.mot.length - 1);
        this.valider_disabled = true;
      }
    },
    validerMot() {
      // ajouter le test avec l'api et le changement d'état des lettres
      if (this.mot.length == 5) {
        console.log(this.mot);
        const copieLettres = this.lettres_input.map(lettre => ({ ...lettre }));
        this.mots_valides.push(copieLettres);
        this.reinitialiserSaisie();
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
