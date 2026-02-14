// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
const
 flowersLyrics = [
    // Verso 1
    { 
time: 5.2, text: "La niña de casa salió para verme", duration: 3.2
 },
    { 
time: 8.6, text: "Y aunque reservada conmigo se pierde", duration: 3.8
 },
    { 
time: 13.1, text: "Pasaban las horas, son las 4:20", duration: 3.9
 },
    { 
time: 17.6, text: "Un polvo en la cama y después vuelvo a verte", duration: 4.2
 },

    // Estribillo
    { 
time: 22.8, text: "Y yo que me muero por un besito", duration: 3.4
 },
    { 
time: 26.3, text: "Y aprovechando que estamos solitos", duration: 3.2
 },
    { 
time: 29.5, text: "Toma mi mano y deja el mundo atrás", duration: 5.0
 },

    // Verso 2
    { 
time: 34.8, text: "Soy el ladrón que se robó el castillo", duration: 3.5
 },
    { 
time: 38.3, text: "Pa' llevarme a la princesa conmigo", duration: 3.4
 },
    { 
time: 41.7, text: "Ser felices por la eternidad", duration: 5.2
 },

    // Puente / Pre-Coro
    { 
time: 47.0, text: "No soy tu amigo, yo seré tu amante", duration: 3.2
 },
    { 
time: 50.2, text: "Dile a tus padres que ya no te marquen", duration: 3.3
 },
    { 
time: 53.5, text: "Que esta noche no vas a regresar", duration: 5.0
 },

    // Interludio Instrumental
    { 
time: 58.5, text: "Que todas las noches sentí...", duration: 2.5
 },
    { 
time: 61.0, text: "Como un maldito insomnio", duration: 2.8
 },
    { 
time: 63.8, text: "¡Ay, chiquita! Cristian Basso...", duration: 3.5
 },

    // Verso 3
    { 
time: 76.8, text: "Manipuladora y un poquito inestable", duration: 3.6
 },
    { 
time: 80.4, text: "Si se va a derrumbar ya no hay quien la pare", duration: 3.5
 },
    { 
time: 83.9, text: "Ella es especial...", duration: 2.2
 },

    // Final
    { 
time: 86.1, text: "Mi miedo a dormirte, tu fiel amante", duration: 3.9
 },
    { 
time: 90.0, text: "En este sueño eterno a despertarte", duration: 3.5
 },
    { 
time: 93.5, text: "Déjate llevar...", duration: 2.5
 },

    // Repetición Coro Final
    { 
time: 96.0, text: "Y yo que me muero por un besito", duration: 3.4
 },
    { 
time: 99.4, text: "Aprovechando que estamos solitos", duration: 3.2
 },
    { 
time: 102.6, text: "Toma mi mano y deja el mundo atrás", duration: 5.0
 },

    // Cierre
    { 
time: 108.0, text: "Soy el ladrón que se robó el castillo", duration: 3.5
 },
    { 
time: 111.5, text: "Pa' llevarme a la princesa conmigo", duration: 3.4
 },
    { 
time: 114.9, text: "Ser felices toda la eternidad", duration: 4.5
 }
];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);