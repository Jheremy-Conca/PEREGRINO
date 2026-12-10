<template>
  <div id="game" ref="contenedor"></div>
</template>

<script setup>
// El juego (Phaser 3) vive en game/. Se carga solo en el navegador, cuando la página ya está montada.
const contenedor = ref(null)
let juego = null

onMounted(async () => {
  const { iniciarJuego } = await import('~/game/main.js')
  juego = await iniciarJuego(contenedor.value)
})

onBeforeUnmount(() => {
  if (juego) juego.destroy(true)
  juego = null
})
</script>
