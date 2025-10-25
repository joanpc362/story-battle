// Referencias
const historia = document.getElementById("historia");
const fraseInput = document.getElementById("frase");
const btnAgregar = document.getElementById("btn-agregar");
const btnGuardar = document.getElementById("btn-guardar");
const btnVer = document.getElementById("btn-ver");
const btnReiniciar = document.getElementById("btn-reiniciar");
const mensajeJuego = document.getElementById("mensaje-juego");
const modoActual = document.getElementById("modo-actual");
const descripcionJuego = document.getElementById("descripcion-juego");
const temas = document.getElementById("temas");

const modal = document.getElementById("modal-historias");
const listaHistorias = document.getElementById("lista-historias");
const cerrarModal = document.getElementById("cerrar-modal");

// Variables del juego
let historiaActual = [];
let modo = null;
let limite = Infinity;
let tema = "";

// Cambiar modo
function cambiarModo(nuevoModo) {
  historiaActual = [];
  historia.innerHTML = "";
  mensajeJuego.textContent = "";
  modo = nuevoModo;

  switch (modo) {
    case "rapido":
      limite = 5;
      modoActual.textContent = "Modo actual: ⚡ Rápido";
      descripcionJuego.textContent = "Tienes solo 5 frases para construir tu historia.";
      temas.style.display = "none";
      document.body.style.background = "linear-gradient(135deg,#ffe0e0,#fff0f0)";
      break;
    case "tematico":
      limite = 10;
      modoActual.textContent = "Modo actual: 🎭 Temático";
      descripcionJuego.textContent = "Elige un tema y escribe una historia relacionada.";
      temas.style.display = "block";
      document.body.style.background = "linear-gradient(135deg,#e0f0ff,#d0e0ff)";
      break;
    case "libre":
      limite = Infinity;
      modoActual.textContent = "Modo actual: 🪶 Libre";
      descripcionJuego.textContent = "Sin límites, escribe todo lo que tu imaginación permita.";
      temas.style.display = "none";
      document.body.style.background = "linear-gradient(135deg,#f0e6ff,#fafafa)";
      break;
  }
  scrollToSection("juego");
}

// Elegir tema
function elegirTema(nombre) {
  tema = nombre;
  mensajeJuego.textContent = `🎬 Tema seleccionado: ${tema}`;
  temas.style.display = "none";
  const frasesIniciales = {
    Terror: "Una sombra se movía en la oscuridad...",
    Comedia: "Todo comenzó con una broma que salió mal...",
    Fantasía: "En un reino lejano, la magia aún era real..."
  };
  historiaActual.push(frasesIniciales[tema]);
  mostrarHistoria();
}

// Mostrar historia
function mostrarHistoria() {
  historia.innerHTML = historiaActual
    .map((f,i)=>`<p><strong>${i+1}.</strong> ${f}</p>`).join("");
}

// Agregar frase
btnAgregar.addEventListener("click", ()=>{
  const frase = fraseInput.value.trim();
  if(!modo){ mensajeJuego.textContent="⚠️ Primero elige un modo."; return;}
  if(!frase){ mensajeJuego.textContent="⚠️ Escribe una frase."; return;}
  if(historiaActual.length>=limite){
    mensajeJuego.textContent="⛔ Has llegado al límite de frases.";
    return;
  }
  historiaActual.push(frase);
  mostrarHistoria();
  fraseInput.value="";
  mensajeJuego.textContent = historiaActual.length>=limite
    ? "🎉 ¡Historia completa! Guarda o reinicia."
    : "✅ Frase agregada.";
});

// Guardar historia
btnGuardar.addEventListener("click", ()=>{
  if(!historiaActual.length){
    mensajeJuego.textContent="⚠️ No hay nada que guardar."; return;
  }
  let historias=JSON.parse(localStorage.getItem("historias"))||[];
  const nueva={
    fecha:new Date().toLocaleString(),
    modo:modo||"sin modo",
    tema:tema||"sin tema",
    contenido:[...historiaActual],
  };
  historias.push(nueva);
  localStorage.setItem("historias",JSON.stringify(historias));
  mensajeJuego.textContent="💾 Historia guardada correctamente.";
});

// Ver historias
btnVer.addEventListener("click",()=>{
  const historias=JSON.parse(localStorage.getItem("historias"))||[];
  listaHistorias.innerHTML="";
  if(historias.length===0){
    listaHistorias.innerHTML="<p>No hay historias guardadas aún.</p>";
  }else{
    historias.forEach((h,i)=>{
      const item=document.createElement("p");
      item.innerHTML=`<strong>Historia ${i+1}</strong> (${h.fecha})<br>
        <em>Modo: ${h.modo} | Tema: ${h.tema}</em><br>
        ${h.contenido.join(" ")}<br>
        <button onclick="cargarHistoria(${i})">Cargar 🔄</button>`;
      listaHistorias.appendChild(item);
    });
  }
  modal.style.display="block";
});

// Cerrar modal
cerrarModal.addEventListener("click",()=>modal.style.display="none");

// Cargar historia
function cargarHistoria(index){
  const historias=JSON.parse(localStorage.getItem("historias"))||[];
  const seleccionada=historias[index];
  historiaActual=[...seleccionada.contenido];
  mostrarHistoria();
  mensajeJuego.textContent=`📖 Historia ${index+1} cargada.`;
  modal.style.display="none";
}

// Reiniciar
btnReiniciar.addEventListener("click",()=>{
  if(confirm("¿Seguro que quieres reiniciar?")){
    historiaActual=[];
    historia.innerHTML="";
    mensajeJuego.textContent="🔁 Historia reiniciada.";
  }
});

// Scroll suave
function scrollToSection(id){
  document.getElementById(id).scrollIntoView({behavior:"smooth"});
}