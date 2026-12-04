<template>
  <div class="mot">
    <Lettre v-for="lettre in this.mot" :lettre="lettre" />
  </div>
</template>

<script>
import Lettre from "./Lettre.vue";

export default {
  name: 'Mot',
  components: {
    Lettre
  },
  props: {
    mot: {
      type: Object,
      required: true
    }
  }
}
</script>

<style>
.mot {
  display: flex;
  flex-direction: row;
  justify-content: center;
  width: 600px;
  gap: 10px;
  margin-bottom: 10px;
}
</style>
