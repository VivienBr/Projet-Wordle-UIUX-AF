<template>
  <div id="chrono">
    {{ tempsFormate }}
  </div>
</template>

<script>
export default {
  name: 'Chrono',
  props: {
    dureeInitiale: {
      type: Number,
      default: 600
    },
    actif: {
      type: Boolean,
      default: false
    }
  },
  emits: ['tick', 'tempsEcoule'],
  data() {
    return {
      temps_restant: this.dureeInitiale,
      interval_id: null
    }
  },
  computed: {
    tempsFormate() {
      const minutes = Math.floor(this.temps_restant / 60);
      const secondes = this.temps_restant % 60;
      return `${String(minutes).padStart(2, '0')}:${String(secondes).padStart(2, '0')}`;
    }
  },
  watch: {
    actif(estActif) {
      if (estActif) {
        this.demarrer();
      } else {
        this.arreter();
      }
    }
  },
  mounted() {
    if (this.actif) {
      this.demarrer();
    }
  },
  beforeUnmount() {
    this.arreter();
  },
  methods: {
    demarrer() {
      if (this.interval_id !== null || this.temps_restant <= 0) return;
      this.interval_id = setInterval(() => {
        if (this.temps_restant > 0) {
          this.temps_restant -= 1;
          this.$emit('tick', {
            temps_restant: this.temps_restant,
            duree_ecoulee: this.dureeInitiale - this.temps_restant
          });
        }
        if (this.temps_restant <= 0) {
          this.arreter();
          this.$emit('tempsEcoule', {
            duree_ecoulee: this.dureeInitiale
          });
        }
      }, 1000);
    },
    arreter() {
      if (this.interval_id !== null) {
        clearInterval(this.interval_id);
        this.interval_id = null;
      }
    },
    reinitialiser() {
      this.arreter();
      this.temps_restant = this.dureeInitiale;
    }
  }
}
</script>

<style>
#chrono {
  width: 450px;
  text-align: center;
  font-size: 22px;
  font-weight: bold;
  margin-bottom: 15px;
}
</style>