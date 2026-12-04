<template>
  <div id="clavier">
    <div id="lettres">
      <Lettre v-for="lettre in this.lettres" :lettre="lettre" :key="lettre.cara" @clicLettre="clicLettre"></Lettre>
    </div>
    <div id="boutons">
      <div id="effacer" class="cliquable" @click="effacerLettre">Effacer</div>
      <div id="valider" :class="`${this.valider_disabled ? 'disabled' : 'cliquable'}`" @click="validerMot">Entrée</div>
    </div>
  </div>
</template>

<script>
import Lettre from "./Lettre.vue";

export default {
  name: 'VirtualKeyboard',
  components: {
    Lettre
  },
  props: {
    valider_disabled: {
      type: Boolean,
      required: true
    }
  },
  data() {
    return {
      lettres: [],
      alphabet: ['A', 'Z', 'E', 'R' ,'T', 'Y', 'U', 'I', 'O', 'P', 'Q', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', 'M', 'W', 'X', 'C', 'V', 'B', 'N'],
    }
  },
  mounted() {
    this.alphabet.forEach(l => {
      this.lettres.push({"cara": l, "etat": 0, "cliquable": true});
    });
    window.addEventListener('keydown', this.handleKeydown);
  },
  beforeUnmount() {
    window.removeEventListener('keydown', this.handleKeydown);
  },
  methods: {
    initialiser() {
      this.lettres.forEach(lettre => {
        lettre.etat = 0
      });
    },
    clicLettre(lettre) {
      this.$emit('clicLettre', lettre);
    },
    validerMot() {
      if (!this.valider_disabled) {
        this.$emit('validerMot');
      }
    },
    effacerLettre() {
      this.$emit('effacerLettre');
    },
    handleKeydown(event) {
      const key = event.key;
      if (this.alphabet.includes(key.toUpperCase())) {
        this.$emit('clicLettre', this.lettres.find(lettre => lettre.cara == key.toUpperCase()));
      } else if (['é','è','ê','ë'].includes(key)) {
        this.$emit('clicLettre', this.lettres.find(lettre => lettre.cara == 'E'));
      } else if (['â','à','ä'].includes(key)) {
        this.$emit('clicLettre', this.lettres.find(lettre => lettre.cara == 'A'));
      }  else if (['î','ï'].includes(key)) {
        this.$emit('clicLettre', this.lettres.find(lettre => lettre.cara == 'I'));
      } else if (['ô'].includes(key)) {
        this.$emit('clicLettre', this.lettres.find(lettre => lettre.cara == 'O'));
      } else if (['û','ù'].includes(key)) {
        this.$emit('clicLettre', this.lettres.find(lettre => lettre.cara == 'U'));
      } else if (key === "Backspace") {
        this.effacerLettre();
      } else if (key === "Enter") {
        this.validerMot();
      }
    }
  }
}
</script>

<style>
#clavier {
  display: flex;
  flex-direction: row;
  gap: 20px;
  width: 800px;
  align-items: center;
}

#lettres {
  display: flex;
  flex-direction: row;
  justify-content: center;
  flex-wrap: wrap;
  width: 600px;
  gap: 3px;
}

#effacer, #valider {
  padding: 10px;
  color: white;
  font-size: 20px;
  font-weight: bold;
  border-radius: 5px;
  text-align: center;
  margin: 5px;
  width: 100px;
}

#effacer {
  background-color: firebrick;
}

#valider {
  background-color: teal;
}

#valider.disabled {
  opacity: 0.4;
  cursor: unset;
}
</style>
