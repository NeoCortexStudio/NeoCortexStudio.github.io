/* LO ÚNICO QUE HAY QUE TOCAR CADA SEMANA.
   Episodio nuevo: copia un renglón, cambia número, títulos, fecha (sábado 5 pm del centro de México = T17:00:00-06:00)
   «youtube» se llena solo unos minutos después de que el video sea público, si está en la lista y su título termina en «EP 2» (o pega su clave de 11 letras).
   «img» = imagen de /serie/ mientras no sale (opcional); al salir se pone sola la miniatura de YouTube. Si no agregas el renglón, el episodio aparece igual con el título de YouTube.
   Mod: el enlace de descarga (https://…), la versión y el peso del botón «Descargar para Java». Al cambiarlos, corre herramientas/generar.py.
   Bedrock sale el 28 de diciembre: su aviso está en herramientas/contenido/mod.html y en inicio.html. */
window.NC = {
  serie: {
    canal: 'https://www.youtube.com/@MrSimonSi',
    lista: 'https://www.youtube.com/playlist?list=PLTtQvb7d5lmc',
    auto: 'https://raw.githubusercontent.com/NeoCortexStudio/NeoCortexStudio.github.io/episodios/',
    capitulos: [
      { n: 1, es: 'Tu Mejor Amigo', en: 'Your Best Friend', fecha: '2026-12-26T17:00:00-06:00', youtube: '', img: 'serie/ep1.webp' }
    ]
  },
  mod: {
    java: { url: 'https://github.com/NeoCortexStudio/NeoCortexStudio.github.io/releases/download/mod-java-1.0.0/simon-1.0.0.jar', version: '1.0.0', peso: '43 MB' }
  }
};
