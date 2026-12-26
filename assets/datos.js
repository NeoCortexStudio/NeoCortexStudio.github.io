/* LO ÚNICO QUE HAY QUE TOCAR CADA SEMANA.
   Episodio nuevo: copia un renglón, cambia número, títulos, fecha (sábado 5 pm del centro de México = T17:00:00-06:00)
   y, cuando el video ya esté en YouTube, pega su clave de 11 letras en «youtube». «img» = miniatura guardada en /serie/ (opcional).
   Mod: pega el enlace de descarga en «url» y el botón se prende solo. Vacío = dice MUY PRONTO. */
window.NC = {
  serie: {
    canal: 'https://www.youtube.com/@MrSimonSi',
    capitulos: [
      { n: 1, es: 'Tu Mejor Amigo', en: 'Your Best Friend', fecha: '2026-12-26T17:00:00-06:00', youtube: '', img: '' }
    ]
  },
  mod: {
    java: { url: '', version: '', peso: '' },
    bedrock: { url: '', version: '', peso: '' }
  }
};
