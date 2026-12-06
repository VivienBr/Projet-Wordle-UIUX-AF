<template>
  <div>
    <div id="tentatives">
      <Mot v-for="mot in mots_valides" :mot="mot" />
    </div>
    <div id="saisie">
      <div v-if="etat_partie === 1" id="input">
        <Lettre v-for="lettre in this.lettres_input" :lettre="lettre" />
        <div v-if="this.message_erreur != ''" id="erreur">{{ this.message_erreur }}</div>
      </div>
      <VirtualKeyboard 
        v-model:valider_disabled="this.valider_disabled" v-model:lettres="this.lettres_clavier" v-model:alphabet=this.alphabet 
        @clicLettre="clicLettreClavier" @validerMot="validerMot" @effacerLettre="effacerLettre" 
      />
    </div>
    <!-- <Chrono ref="chrono" :actif="chrono_actif" @tick="majDuree" @tempsEcoule="tempsEcoule"/> -->
  </div>
</template>

<script>
import Mot from "./Mot.vue";
import Chrono from "./Chrono.vue";
import Lettre from './Lettre.vue';
import VirtualKeyboard from './VirtualKeyboard.vue';
import {getNouveauMot, verifMot} from '../services/api.js'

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
      lettres_clavier: [],
      alphabet: ['a', 'z', 'e', 'r' ,'t', 'y', 'u', 'i', 'o', 'p', 'q', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'm', 'w', 'x', 'c', 'v', 'b', 'n'],
      mot_a_deviner: "",
      mots_valides: [],
      lettres_input: [],mot_input: "",
      id_curseur: 0,
      valider_disabled: true,
      etat_partie: 1,
      message_erreur: ""
    }
  },
  mounted() {
    this.alphabet.forEach(l => {
      this.lettres_clavier.push({"cara": l, "etat": 0, "cliquable": true});
    });
    for (let i=0; i<5; i++) {
      this.lettres_input.push({"cara": "", "etat": 0, "cliquable": false});
    }
    getNouveauMot().then((resultat => {
      this.mot_a_deviner = resultat;
      console.log(this.mot_a_deviner);
    }));
  },
  methods: {
    nouvellePartie() {
      this.alphabet.forEach(l => {
        this.lettres.push({"cara": l, "etat": 0, "cliquable": true});
      });
      for (let i=0; i<5; i++) {
        this.lettres_input.push({"cara": "", "etat": 0, "cliquable": false});
      }
      getNouveauMot().then((resultat => {
        this.mot_a_deviner = resultat;
        console.log(this.mot_a_deviner);
      }));
    },
    reinitialiserSaisie() {
      this.lettres_input.forEach(lettre => {
        lettre.cara = "";
        lettre.etat = 0;
      });
      this.mot_input = "";
      this.id_curseur = 0;
    },
    clicLettreClavier(lettre) {
      this.message_erreur = "";
      if (this.id_curseur < 5 && this.etat_partie == 1) {
        this.lettres_input[this.id_curseur].cara = lettre.cara;
        this.id_curseur += 1;
        this.mot_input += lettre.cara;
        if (this.id_curseur == 5) {
          this.valider_disabled = false;
        } else {
          this.valider_disabled = true;
        }
      }
    },
    effacerLettre() {
      if (this.mot_input.length > 0) {
        this.id_curseur -= 1;
        this.lettres_input[this.id_curseur].cara = "";
        this.mot_input = this.mot_input.substring(0, this.mot_input.length - 1);
        this.valider_disabled = true;
      }
    },
    validerMot() {
      if (this.mot_input.length == 5) {
        verifMot(this.mot_input).then((resultat => {
          if (resultat) {
            const copieLettres = this.lettres_input.map(lettre => ({ ...lettre }));
            for (let i=0; i<5; i++) {
              let etat;
              if (copieLettres[i].cara == this.mot_a_deviner[i]) {
                etat = 3;
              } else if (this.mot_a_deviner.includes(copieLettres[i].cara)) {
                etat = 2;
              } else {
                etat = 1;
              }
              copieLettres[i].etat = etat;
              this.lettres_clavier.find(lettre => lettre.cara == this.mot_input[i]).etat = etat;
            }
            this.mots_valides.push(copieLettres);

            if (this.mot_a_deviner == this.mot_input) {
              this.etat_partie = 2;
              console.log("---------- gagné ----------");
            } else if (this.mots_valides.length > 5) {
              this.etat_partie = 0;
              console.log("---------- perdu ----------");
            }

            this.reinitialiserSaisie();
          } else {
            this.message_erreur = "Mot invalide";
          }
        }));
      }
    }
  }
}
</script>

<style>
#tentatives {
  width: 800px;
  margin: auto;
}

#saisie {
  display: flex;
  flex-direction: column;
  width: 800px;
  margin: auto;
}

#input {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: center;
  width: 600px;
  gap: 10px;
}

#input .lettre {
  background-color: white;
  border: 1px solid black;
  color: black;
}

#erreur {
  font-weight: bold;
  color: white;
  width: 200px;
  background-color: crimson;
  border-radius: 10px;
  padding: 8px;
  margin: 10px 200px 0 200px;
}
</style>

/**
Etats de la partie : 
  0 = perdue
  1 = en cours
  2 = gagnée
*/