console.log("app.js cargado");


const registro1 = document.querySelector("#registro1");

function anotar1(forma, texto) {
  const li = document.createElement("li");
  li.classList.add("list-group-item", "py-1");
  const negrita = document.createElement("strong");
  negrita.textContent = forma;
  li.append(negrita, `: ${texto}`);
  registro1.append(li);
  console.log(`Ejercicio 1 · ${forma}: ${texto}`);
}

function formaAtributo() {
  anotar1("atributo onclick", "mezcla HTML y JavaScript; solo se ve en código antiguo");
}

const btnPropiedad = document.querySelector("#btnPropiedad");

btnPropiedad.onclick = () => {
  anotar1("propiedad .onclick", "primer manejador");
};

btnPropiedad.onclick = () => {
  anotar1("propiedad .onclick", "segundo manejador (el primero ya no está)");
};

const btnListener = document.querySelector("#btnListener");

btnListener.addEventListener("click", () => {
  anotar1("addEventListener", "primer manejador");
});

btnListener.addEventListener("click", () => {
  anotar1("addEventListener", "segundo manejador");
});

const btnUnaVez = document.querySelector("#btnUnaVez");

btnUnaVez.addEventListener("click", (e) => {
  console.log("Ejercicio 1 · target:", e.target, "currentTarget:", e.currentTarget);
  anotar1("once", "solo responde al primer clic");
  e.currentTarget.textContent = "Ya no responde";
}, { once: true });

function limpiarRegistro1() {
  registro1.textContent = "";
}

document.querySelector("#limpiar1").addEventListener("click", () => {
  limpiarRegistro1();
  console.log("Ejercicio 1 · registro limpio");
});


const teclas = document.querySelector("#teclas");
const tecla = document.querySelector("#tecla");
const codigo = document.querySelector("#codigo");
const mayus = document.querySelector("#mayus");
const ctrl = document.querySelector("#ctrl");
const alt = document.querySelector("#alt");

function marcar(etiqueta, pulsada) {
  etiqueta.classList.toggle("text-bg-success", pulsada);
  etiqueta.classList.toggle("text-bg-light", !pulsada);
}

teclas.addEventListener("keydown", (e) => {
  tecla.textContent = e.key;
  codigo.textContent = e.code;
  marcar(mayus, e.shiftKey);
  marcar(ctrl, e.ctrlKey);
  marcar(alt, e.altKey);
  console.log(`Ejercicio 2 · e.key: ${e.key} · e.code: ${e.code}`);
});

const soloCifras = document.querySelector("#soloCifras");
const aviso2 = document.querySelector("#aviso2");

soloCifras.addEventListener("keydown", (e) => {
  const esCaracter = e.key.length === 1;
  const esCifra = /^[0-9]$/.test(e.key);

  if (esCaracter && !esCifra && !e.ctrlKey) {
    e.preventDefault();
    aviso2.textContent = `«${e.key}» no es una cifra: no se escribe.`;
    console.log(`Ejercicio 2 · bloqueada la tecla ${e.key}`);
  } else {
    aviso2.textContent = "";
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    limpiarRegistro1();
    registro3.textContent = "";
    ultimoEvento = null;
    teclas.value = "";
    tecla.textContent = "–";
    codigo.textContent = "–";
    marcar(mayus, false);
    marcar(ctrl, false);
    marcar(alt, false);
    console.log("Ejercicio 2 · Esc: registros limpios");
  }
});


const registro3 = document.querySelector("#registro3");
const verCaptura = document.querySelector("#verCaptura");
const pararEnMedio = document.querySelector("#pararEnMedio");
let ultimoEvento = null;

function anotar3(e, fase) {
  if (e !== ultimoEvento) {
    registro3.textContent = "";
    ultimoEvento = e;
  }
  const li = document.createElement("li");
  li.textContent = `${fase} en ${e.currentTarget.id} (target: ${e.target.id})`;
  registro3.append(li);
  console.log(`Ejercicio 3 · ${li.textContent}`);
}

const cajas = document.querySelectorAll("#exterior, #medio, #interior");

cajas.forEach((caja) => {
  caja.addEventListener("click", (e) => {
    if (verCaptura.checked) {
      anotar3(e, "captura");
    }
  }, true);

  caja.addEventListener("click", (e) => {
    anotar3(e, "burbujeo");
    if (pararEnMedio.checked && e.currentTarget.id === "medio") {
      e.stopPropagation();
      registro3.lastElementChild.append(" → stopPropagation()");
      console.log("Ejercicio 3 · propagación parada en medio");
    }
  });
});


const ideas = document.querySelector("#ideas");
const idea = document.querySelector("#idea");

function actualizarTotal() {
  const hechas = ideas.querySelectorAll(".text-decoration-line-through").length;
  document.querySelector("#totalIdeas").textContent = `${hechas} de ${ideas.children.length}`;
}

function crearIdea(texto) {
  const li = document.createElement("li");
  li.classList.add("list-group-item", "d-flex", "align-items-center", "gap-2");

  const span = document.createElement("span");
  span.classList.add("flex-grow-1");
  span.textContent = texto;

  const cerrar = document.createElement("button");
  cerrar.type = "button";
  cerrar.classList.add("btn-close");
  cerrar.setAttribute("aria-label", "Borrar");

  li.append(span, cerrar);
  ideas.append(li);
  console.log(`Ejercicio 4 · idea creada: ${texto}`);
}

document.querySelector("#formIdea").addEventListener("submit", (e) => {
  e.preventDefault();
  const texto = idea.value.trim();

  if (texto === "") {
    idea.classList.add("is-invalid");
    console.log("Ejercicio 4 · idea vacía");
    return;
  }

  idea.classList.remove("is-invalid");
  crearIdea(texto);
  e.target.reset();
  actualizarTotal();
});

idea.addEventListener("input", () => {
  idea.classList.remove("is-invalid");
});

ideas.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (li === null) {
    return;
  }

  if (e.target.classList.contains("btn-close")) {
    li.remove();
    console.log("Ejercicio 4 · idea borrada");
  } else {
    li.classList.toggle("text-decoration-line-through");
    li.classList.toggle("text-body-secondary");
    console.log("Ejercicio 4 · idea tachada o destachada");
  }

  actualizarTotal();
});

actualizarTotal();


const REGLAS = {
  dni: /^[0-9]{8}[A-Z]$/i,
  cp: /^(0[1-9]|[1-4][0-9]|5[0-2])[0-9]{3}$/,
  telefono: /^[6789][0-9]{8}$/,
  matricula: /^[0-9]{4} ?[BCDFGHJKLMNPRSTVWXYZ]{3}$/i,
  correo: /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i
};

const patron = document.querySelector("#patron");

document.querySelector("#comprobador").addEventListener("input", (e) => {
  const campo = e.target;
  const regla = REGLAS[campo.id];
  const valor = campo.value.trim();

  patron.textContent = String(regla);

  if (valor === "") {
    campo.classList.remove("is-valid", "is-invalid");
    return;
  }

  const correcto = regla.test(valor);
  campo.classList.toggle("is-valid", correcto);
  campo.classList.toggle("is-invalid", !correcto);
  console.log(`Ejercicio 5 · ${campo.id}: "${valor}" → ${correcto}`);
});

const texto5 = document.querySelector("#texto5");
const resultado5 = document.querySelector("#resultado5");
const aviso5 = document.querySelector("#aviso5");

document.querySelector("#ocultar").addEventListener("click", () => {
  const telefonos = /[6789][0-9]{8}/g;
  const texto = texto5.value;

  const encontrados = texto.match(telefonos);
  const total = encontrados === null ? 0 : encontrados.length;

  resultado5.textContent = texto.replace(telefonos, "*********");
  aviso5.textContent = `Teléfonos ocultados: ${total}.`;
  console.log("Ejercicio 5 · teléfonos encontrados:", encontrados);
});


const TREINTA_DIAS = 60 * 60 * 24 * 30;
const formPrefs = document.querySelector("#formPrefs");
const nombre6 = document.querySelector("#nombre6");

function guardarCookie(nombre, valor) {
  document.cookie = `${nombre}=${encodeURIComponent(valor)}; max-age=${TREINTA_DIAS}; path=/; SameSite=Lax`;
}

function leerCookie(nombre) {
  const trozo = document.cookie
    .split("; ")
    .find((parte) => parte.startsWith(`${nombre}=`));

  if (trozo === undefined) {
    return null;
  }

  return decodeURIComponent(trozo.substring(nombre.length + 1));
}

function borrarCookie(nombre) {
  document.cookie = `${nombre}=; max-age=0; path=/; SameSite=Lax`;
}

function aplicarTema(tema) {
  document.documentElement.setAttribute("data-bs-theme", tema === "oscuro" ? "dark" : "light");
}

function mostrarPreferencias() {
  const nombre = leerCookie("nombre");
  let tema = leerCookie("tema");

  if (tema === null) {
    tema = "claro";
  }

  aplicarTema(tema);
  document.querySelector(tema === "oscuro" ? "#temaOscuro" : "#temaClaro").checked = true;

  nombre6.value = nombre === null ? "" : nombre;

  const saludo = document.querySelector("#saludo");
  if (nombre === null) {
    saludo.textContent = "No hay preferencias guardadas.";
  } else {
    saludo.textContent = `Hola, ${nombre}. Tu tema es el ${tema}.`;
  }

  document.querySelector("#verCookies").textContent = document.cookie === "" ? "(vacío)" : document.cookie;
  console.log(`Ejercicio 6 · cookies: ${document.cookie}`);
}

formPrefs.addEventListener("submit", (e) => {
  e.preventDefault();
  const nombre = nombre6.value.trim();

  if (nombre === "") {
    nombre6.classList.add("is-invalid");
    console.log("Ejercicio 6 · nombre vacío: no se guarda nada");
    return;
  }

  nombre6.classList.remove("is-invalid");
  const tema = document.querySelector("[name='tema']:checked").value;
  guardarCookie("nombre", nombre);
  guardarCookie("tema", tema);
  console.log(`Ejercicio 6 · guardado: ${nombre}, ${tema}`);
  mostrarPreferencias();
});

nombre6.addEventListener("input", () => {
  nombre6.classList.remove("is-invalid");
});

document.querySelector("#borrarPrefs").addEventListener("click", () => {
  borrarCookie("nombre");
  borrarCookie("tema");
  formPrefs.reset();
  nombre6.classList.remove("is-invalid");
  console.log("Ejercicio 6 · cookies borradas");
  mostrarPreferencias();
});

mostrarPreferencias();
