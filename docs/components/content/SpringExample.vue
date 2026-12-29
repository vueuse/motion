<script setup>
import { useMotionProperties, useSpring } from '@vueuse/motion'
import { ref } from 'vue'

const track = ref(null)
const box = ref(null)
const { motionProperties } = useMotionProperties(box, { x: 0 })
const { set, stop } = useSpring(motionProperties, {
  duration: 1000,
  bounce: 0,
})

let atEnd = false

function animate() {
  atEnd = !atEnd
  set({ x: atEnd ? track.value.clientWidth - box.value.offsetWidth : 0 })
}
</script>

<template>
  <div ref="track" class="track">
    <button ref="box" type="button" @click="animate" @keydown.esc="stop()">
      Move me
    </button>
  </div>
</template>

<style scoped>
.track {
  max-width: 24rem;
  outline: 2px solid #41b883;
}

button {
  display: block;
  padding: 1rem;
  background: #41b883;
  color: #122e26;
  cursor: pointer;
}
</style>
