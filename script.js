// ===== GLOBAL VARIABLES =====
const currentSlide = 0
let isPlaying = false
let reasonCounter = 1
let logoClickCount = 0
let heartRainActive = false
let quizScore = 0
let currentQuestionIndex = 0

// ===== DATA ARRAYS =====
const loveReasons = [
  "Amo tu sonrisa cachetona que ilumina mis días más oscuros, mi niña preciosa.",
  "Amo cómo te dedicas a estudiar para ser la mejor profesora de jardín del mundo.",
  "Amo tu personalidad única: agresiva pero tierna, complicada pero de corazón puro.",
  "Amo cómo tu cabello negro se vuelve castaño con el sol, como si fueras mágica.",
  "Amo que seas decidida y sepas lo que quieres, mi renegoncita hermosa.",
  "Amo tus cachetes que adoro pellizcar y besar cada día.",
  "Amo que después de 7 años de conocernos, aún me hagas sentir mariposas.",
  "Amo que seas más chiquita que yo, perfecta para abrazarte y protegerte.",
  "Amo tu amor por los tulipanes y las flores de loto, tan hermosas como tú.",
  "Amo que este año sea diferente porque ambos hemos madurado, mi amor eterno.",
]

const aiResponses = [
  "¡Mi cachetona preciosa! Me encanta cuando me hablas así 💕",
  "Eres la razón por la que mi corazón late más fuerte, mi niña hermosa",
  "¿Sabes que eres la profesora más linda del mundo? 👩‍🏫💜",
  "Cada día que pasa te amo más, mi renegoncita adorada",
  "Tus cachetes son mi lugar favorito en todo el universo 😊",
  "Quiero estar contigo para siempre, mi amor de 19 años",
  "Eres perfecta tal como eres, mi chiquita preciosa",
  "Me encanta cómo me dices 'amor' con esa voz dulce tuya",
  "Sueño con el día que tengamos una hija igualita a ti 👶💕",
  "Eres mi mundo entero, mi mugrosa favorita 😘",
]

const poems = [
  {
    title: "Mi Cachetona del Alma",
    content: `Eres la profesora de mi corazón,<br>
la que enseña amor sin condición.<br>
Con tus cachetes que adoro besar,<br>
y tu forma tierna de regañar.<br><br>

Monica, mi renegoncita querida,<br>
eres el sentido de mi vida.<br>
Desde marzo del 2018,<br>
mi amor por ti siempre se mantiene.`,
  },
  {
    title: "Mi Niña Preciosa",
    content: `Chiquita hermosa de ojos brillantes,<br>
con 19 años tan elegantes.<br>
Tu cabello negro que al sol se aclara,<br>
como tu belleza que nunca se para.<br><br>

Estudiando para ser profesora,<br>
mi amor crece a cada hora.<br>
Eres mi sueño hecho realidad,<br>
mi amor, mi vida, mi eternidad.`,
  },
  {
    title: "Nuestro Amor Eterno",
    content: `Siete años de conocernos,<br>
seis años de amarnos.<br>
Terminábamos y volvíamos,<br>
pero nunca nos olvidábamos.<br><br>

Este 2025 es diferente,<br>
porque nuestro amor es permanente.<br>
Maduros, decididos, seguros,<br>
nuestros corazones son puros.`,
  },
  {
    title: "Mi Futura Profesora",
    content: `Con libros y con esmero,<br>
construyes un futuro certero.<br>
Enseñarás con amor y paciencia,<br>
esa es tu más bella ciencia.<br><br>

Mi orgullo no cabe en el pecho,<br>
por todo lo que ya has hecho.<br>
Serás la mejor, no tengo duda,<br>
mi profesora, mi amor, mi ayuda.`
  }
]

const specialMessages = {
  morning: "¡Buenos días, mi cachetona preciosa! Que tengas un día tan hermoso como tu sonrisa. Te amo infinito 🌅💕",
  night: "Buenas noches, mi amor. Sueña conmigo y con nuestro futuro juntos. Descansa, mi niña hermosa 🌙✨",
  study:
    "¡Tú puedes, mi futura profesora favorita! Eres la más inteligente y dedicada. Te admiro tanto, mi amor 📚👩‍🏫",
  miss: "Te extraño tanto que duele el corazón. Cada segundo sin ti se siente eterno. Ven pronto, mi renegoncita 💔😢",
  proud: "Estoy tan orgulloso de ti. ¡Serás la mejor profesora del mundo! 🏆💖",
  love: "Te amo más que a nada en este universo. Eres mi todo. ❤️♾️",
}

const quizQuestions = [
    {
        question: "¿Cuál es mi color favorito?",
        options: ["Negro y Azul", "Rosa y Fucsia", "El color de tus ojos", "Verde esperanza de verte"],
        correct: 0,
    },
    {
        question: "¿En qué año nos conocimos?",
        options: ["2018", "Cuando los dinosaurios existían", "El año pasado", "Desde que nací"],
        correct: 0,
    },
    {
        question: "¿Cuándo es nuestro aniversario?",
        options: ["21 de Julio", "El 30 de Febrero", "Todos los días", "Cuando me des un besito"],
        correct: 0,
    },
    {
        question: "¿Quién es mi novia favorita?",
        options: ["Yo", "La otra", "Roberto", "Las cariñosas"],
        correct: 0,
    },
    {
        question: "Estoy enamorado de...",
        options: ["Todas las anteriores", "Mónica", "Tus cachetitos", "Tus celos"],
        correct: 0,
    },
    {
        question: "A mí me gustan...",
        options: ["Bajitas", "Altas", "como tu, perfecta", "Con buen corazón"],
        correct: 2,
    },
    {
        question: "A mí me gustan...",
        options: ["Mi blanquita hermosa", "Morenas", "Gigantonas", "inteligentes como tu"],
        correct: 3,
    },
    {
        question: "¿Cuántos hijos deseo tener contigo?",
        options: ["3", "Un equipo de fútbol", "Los que Dios nos mande", "1, pero que valga por 10"],
        correct: 0,
    },
    {
        question: "En una pelea de besos, ¿quién gana?",
        options: ["Tú, obvio", "Empate técnico", "El perrito de la vecina", "No me atrevo a comprobarlo"],
        correct: 0,
    },
    {
        question: "En una pelea entre tú y yo, ¿quién ganaría?",
        options: ["Tú", "Yo, con amor", "Gana nuestro amor", "El que tenga más hambre"],
        correct: 0,
    },
    {
        question: "Mi plan perfecto de domingo es…",
        options: ["Estar contigo todo el día", "Dormir hasta las 3 pm", "Comer y dormir", "Pelis y helado"],
        correct: 0,
    },
    {
        question: "Mi forma favorita de despertarte sería…",
        options: ["Con besitos", "Con cosquillas", "Cantándote", "Llamando por tu nombre"],
        correct: 0,
    },
    {
        question: "Si salimos de viaje, ¿a dónde iríamos primero?",
        options: ["A la playa", "A la montaña", "A París", "A un lugar secreto"],
        correct: 0,
    },
    {
        question: "Si me das a elegir entre comer o verte…",
        options: ["Verte siempre", "Comer primero (broma 😏)", "Depende del hambre", "Comer contigo"],
        correct: 0,
    },
    {
        question: "¿Cuánto tiempo duraremos juntos?",
        options: ["Toda la vida", "Hasta que se seque el malecón", "Más que la deuda externa", "Hasta el infinito y más allá"],
        correct: 0,
    },
    {
        question: "Entre tú y yo, ¿quién es más hermoso?",
        options: ["Víctor, claro", "Mónica", "El espejo dice que yo", "Nuestro futuro bebé"],
        correct: 0,
    },
    {
        question: "¿Quién manda en la relación?",
        options: ["Víctor", "Tú, mi reina", "El que tiene el control remoto", "Nuestro perrito"],
        correct: 0,
    },
    {
        question: "¿Quién ama más al otro?",
        options: ["Obviamente Víctor", "Yo te amo más", "Es una competencia reñida", "El que da más besitos"],
        correct: 0,
    },
    {
        question: "¿Cuánto tiempo me soportarías durante todo el día?",
        options: ["Siempre", "Hasta que me dejes sin comida", "Depende de cuántos besos me des", "25 horas al día"],
        correct: 0,
    },
    {
        question: "¿Me amas más que a tus mocos?",
        options: ["Sí", "Es una decisión difícil", "Depende del moco", "Muchísimo más"],
        correct: 0,
    },
];

let shuffledQuestions = [];

const dailyQuotes = [
  "Eres la melodía que mi corazón no puede dejar de tocar. 🎶❤️",
  "En el jardín de mi vida, eres la flor más hermosa y radiante. 🌷",
  "Contigo, cada día es una nueva página en nuestro cuento de amor eterno. 📖💕",
  "Tu sonrisa es el sol que ilumina hasta mis días más grises. ☀️😊",
  "Amarte es como respirar, no puedo evitarlo y es esencial para mi vida. 💨💖",
  "Mi lugar favorito en el mundo es cualquiera que sea a tu lado. 🌍💞",
  "Eres mi sueño hecho realidad, la respuesta a todas mis oraciones. 🙏✨",
  "Por ti, cruzaría mil océanos, solo para ver el brillo en tus ojos. 🌊👀",
  "Cada momento contigo es un tesoro que guardo en el cofre de mi alma. 💎❤️",
  "Te amo más hoy que ayer, pero no tanto como mañana. ♾️💘",
  "Si tuviera que elegir entre respirar y amarte, usaría mi último aliento para decirte cuánto te amo.",
  "Eres la pieza que le faltaba a mi rompecabezas, la que le da sentido a todo.",
  "No sabía lo que era la felicidad hasta que llegaste tú, mi cachetona.",
  "Cada vez que te veo, confirmo que los ángeles sí existen y yo tengo la suerte de amar a uno.",
  "Podría conquistar el mundo con una sola mano, siempre y cuando tú estés sosteniendo la otra.",
  "Mi amor por ti es como el universo, infinito y lleno de estrellas que brillan solo para ti.",
  "Eres mi casualidad más bonita, esa que no esperaba pero que necesitaba con toda mi alma.",
  "No eres Google, pero tienes todo lo que busco en esta vida.",
  "Si el amor es una locura, entonces soy el loco más feliz del mundo gracias a ti.",
  "Tu risa es la banda sonora de mi vida, la melodía que quiero escuchar por siempre.",
  "Me enamoré de tus imperfecciones, porque te hacen perfectamente única para mí.",
  "Eres mi 'ojalá te vea hoy' de todos los días.",
  "No necesito un mapa, porque todos mis caminos me llevan a ti.",
  "Desde que estás en mi vida, todos mis días son 14 de febrero.",
  "Eres la calma en mi tormenta y la locura en mi paz.",
  "Si me dieran a elegir un superpoder, sería el de poder leer tu mente para saber siempre cómo hacerte feliz.",
  "No prometo un 'para siempre', pero sí un 'haré que cada día valga la pena'.",
  "Eres la razón por la que creo en la magia, en el destino y en el poder del amor.",
  "Mi plan no era enamorarme, pero me sonreíste y arruinaste mi plan de la forma más hermosa.",
  "Gracias por enseñarme a amar de verdad, mi futura profesora.",
  "Contigo aprendí que los 'te amo' no se dicen, se demuestran con cada pequeño detalle.",
  "Eres mi notificación favorita, esa que espero con ansias todo el día.",
  "Si mis besos pudieran hablar, te contarían la historia de un amor que no tiene fin.",
  "No importa lo difícil que sea el día, saber que te veré lo convierte todo en algo maravilloso.",
  "Eres mi sol en los días de lluvia y mi luna en las noches oscuras.",
  "Mi corazón tiene tu nombre grabado en cada latido.",
  "No sé qué vi en ti, solo sé que no lo veo en nadie más.",
  "Eres esa persona que tiene el poder de mejorar mi día con solo un 'hola'.",
  "Amarte no es una opción, es una necesidad de mi alma.",
  "Quiero ser el 'buenos días' que te haga sonreír y el 'buenas noches' que te dé paz."
];

let availableQuotes = [...dailyQuotes];

// ===== INITIALIZATION MEJORADA =====
document.addEventListener("DOMContentLoaded", () => {
  // La pantalla de carga es independiente y siempre debe ejecutarse.
  showLoadingScreen();
  
  // El resto de las características pueden fallar si las librerías no cargan,
  // así que las envolvemos en un try...catch.
  try {
    initializeFeatures();
  } catch (error) {
    console.error("Error initializing features:", error);
  }
});

function initializeFeatures() {
  // Initialize particles de forma segura
  if (typeof particlesJS !== 'undefined') {
    initializeParticles();
  } else {
    console.warn("particlesJS not defined, skipping initialization.");
  }

  // Setup event listeners de forma segura
  setupEventListeners();

  // Initialize AOS animations de forma segura
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100,
    });
  } else {
    console.warn("AOS not defined, skipping initialization.");
  }

  // Update counters
  updateCounters();

  // Initialize quiz
  initializeQuiz();

  // Setup easter eggs
  setupEasterEggs();

  // Initial quote
  updateDailyQuote();
}

// ===== PARTICLES INITIALIZATION =====
function initializeParticles() {
  window.particlesJS = window.particlesJS || (() => {})
  if (typeof window.particlesJS !== "undefined") {
    window.particlesJS("particles-js", {
      particles: {
        number: { value: 50, density: { enable: true, value_area: 800 } },
        color: { value: ["#87ceeb", "#dda0dd", "#ffb6c1"] },
        shape: { type: "circle" },
        opacity: { value: 0.6, random: true },
        size: { value: 3, random: true },
        line_linked: { enable: false },
        move: {
          enable: true,
          speed: 1,
          direction: "none",
          random: true,
          straight: false,
          out_mode: "out",
          bounce: false,
        },
      },
      interactivity: {
        detect_on: "canvas",
        events: {
          onhover: { enable: true, mode: "repulse" },
          onclick: { enable: true, mode: "push" },
          resize: true,
        },
      },
      retina_detect: true,
    })
  }
}

// ===== LOADING SCREEN =====
function showLoadingScreen() {
  const loadingScreen = document.getElementById("loading-screen")
  const progressFill = document.querySelector(".progress-fill")
  const progressText = document.querySelector(".progress-text")
  const mainContent = document.getElementById("main-content")
  const heartsContainer = document.querySelector(".loading-hearts-bg");
  const flowersContainer = document.querySelector(".flower-fall-container");

  if (!loadingScreen || !progressFill || !progressText || !mainContent || !heartsContainer || !flowersContainer) {
    if(loadingScreen) loadingScreen.style.display = "none";
    mainContent.style.display = "block";
    return
  }

  // Crear elementos flotantes para la pantalla de carga
  const createLoadingElement = (container, content, count) => {
    for (let i = 0; i < count; i++) {
      const element = document.createElement("div");
      element.className = "loading-element";
      element.innerHTML = content;
      
      const randomAngle = Math.random() * 2 * Math.PI;
      element.style.setProperty('--random-angle', randomAngle);
      
      element.style.left = `${Math.random() * 100}vw`;
      element.style.animationDuration = `${Math.random() * 10 + 15}s`; // Duración entre 15 y 25s
      element.style.animationDelay = `${Math.random() * 0.5}s`; // Delay máximo de 0.5s
      element.style.fontSize = `${Math.random() * 1.5 + 1}rem`; // Tamaño entre 1rem y 2.5rem
      container.appendChild(element);
    }
  };

  // Crear corazones
  createLoadingElement(heartsContainer, '<i class="fas fa-heart"></i>', 20);

  // Crear flores
  const flowers = ["🌷", "🌺", "🌸"];
  flowers.forEach(flower => {
    createLoadingElement(flowersContainer, flower, 15);
  });

  let progress = 0
  const duration = 2000; // 2 segundos para la carga
  const intervalTime = 50; // actualizar cada 50ms
  const increment = (100 / duration) * intervalTime;

  const interval = setInterval(() => {
    progress += increment;
    if (progress > 100) progress = 100;

    progressFill.style.width = progress + "%"
    progressText.textContent = Math.floor(progress) + "%"

    if (progress >= 100) {
      clearInterval(interval)
      setTimeout(() => {
        loadingScreen.style.opacity = "0"
        loadingScreen.style.pointerEvents = "none"
        setTimeout(() => {
          loadingScreen.style.display = "none"
          mainContent.style.display = "block"
          // Trigger AOS animations
          if (window.AOS) {
            window.AOS.refresh()
          }
        }, 500)
      }, 500)
    }
  }, intervalTime)
}

// ===== EVENT LISTENERS =====
function setupEventListeners() {
  // Navigation
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", handleNavigation)
  })

  // Chat functionality
  document.getElementById("send-chat").addEventListener("click", sendMessage)
  document.getElementById("chat-input").addEventListener("keypress", (e) => {
    if (e.key === "Enter") sendMessage()
  })

  document.getElementById("new-quote").addEventListener("click", updateDailyQuote);

  // Love messages
  document.getElementById("new-love-reason").addEventListener("click", generateLoveReason)
  document.getElementById("new-poem").addEventListener("click", generatePoem)

  // Special messages
  document.querySelectorAll(".special-message-card").forEach((card) => {
    card.addEventListener("click", showSpecialMessage)
  })

  // Floating button
  // document.getElementById("surprise-btn").addEventListener("click", showSurprises); // Este elemento no existe en el HTML y causa un error.

  // Logo clicks for easter egg
  document.querySelector(".navbar-brand").addEventListener("click", handleLogoClick)

  // Navbar scroll effect
  window.addEventListener("scroll", handleNavbarScroll)

  // Bootstrap's data-bs-toggle handles this automatically.
  // The manual implementation was removed to prevent conflicts.
}

// ===== NAVIGATION =====
function handleNavigation(e) {
  e.preventDefault()
  const link = e.currentTarget; // Use currentTarget to ensure we get the link element
  const targetSection = link.getAttribute("data-section")
  
  if (targetSection) {
    showSection(targetSection)

    // Update active nav link
    document.querySelectorAll(".nav-link").forEach((navLink) => {
      navLink.classList.remove("active")
    })
    link.classList.add("active")

    // Bootstrap's data-bs-toggle handles this automatically.
    // The manual implementation was removed to prevent conflicts.
  }
}

function showSection(sectionId) {
  // Hide all sections
  document.querySelectorAll(".section").forEach((section) => {
    section.style.display = "none";
    section.classList.remove("active");
  });

  // Show target section
  const targetSection = document.getElementById(sectionId);
  if (targetSection) {
    targetSection.style.display = "block";
    targetSection.classList.add("active");

    // Scroll to top
    window.scrollTo({ top: 0, behavior: "smooth" });

    // Refresh AOS animations
    setTimeout(() => {
      if (window.AOS) {
        window.AOS.refresh();
      }
    }, 100);
  } else {
    console.error(`Section with id "${sectionId}" not found.`);
    // Fallback to home section
    const homeSection = document.getElementById('home');
    if(homeSection) {
      homeSection.style.display = "block";
      homeSection.classList.add("active");
    }
  }
}

function handleNavbarScroll() {
  const navbar = document.querySelector(".navbar-custom")
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled")
  } else {
    navbar.classList.remove("scrolled")
  }
}

// ===== COUNTERS =====
function updateCounters() {
  const knownDate = new Date("2018-03-10T00:00:00");
  const togetherDate = new Date("2025-07-21T00:00:00");

  function updateRealTimeCounters() {
    const now = new Date();

    // "Desde que te conocí" - Tiempo transcurrido
    let diffKnown = now - knownDate;

    let yearsKnown = Math.floor(diffKnown / (1000 * 60 * 60 * 24 * 365.25));
    diffKnown -= yearsKnown * (1000 * 60 * 60 * 24 * 365.25);

    let monthsKnown = Math.floor(diffKnown / (1000 * 60 * 60 * 24 * 30.44));
    diffKnown -= monthsKnown * (1000 * 60 * 60 * 24 * 30.44);

    let daysKnown = Math.floor(diffKnown / (1000 * 60 * 60 * 24));
    diffKnown -= daysKnown * (1000 * 60 * 60 * 24);

    let hoursKnown = Math.floor(diffKnown / (1000 * 60 * 60));
    diffKnown -= hoursKnown * (1000 * 60 * 60);

    let minutesKnown = Math.floor(diffKnown / (1000 * 60));
    diffKnown -= minutesKnown * (1000 * 60);

    let secondsKnown = Math.floor(diffKnown / 1000);

    document.getElementById("years-known").textContent = yearsKnown;
    document.getElementById("months-known").textContent = monthsKnown;
    document.getElementById("days-known").textContent = daysKnown;
    document.getElementById("hours-known").textContent = hoursKnown;
    document.getElementById("minutes-known").textContent = minutesKnown;
    document.getElementById("seconds-known").textContent = secondsKnown;

    // "Juntos oficialmente" - Cuenta regresiva
    let diffTogether = togetherDate - now;

    if (diffTogether > 0) {
      let yearsTogether = Math.floor(diffTogether / (1000 * 60 * 60 * 24 * 365.25));
      diffTogether -= yearsTogether * (1000 * 60 * 60 * 24 * 365.25);

      let monthsTogether = Math.floor(diffTogether / (1000 * 60 * 60 * 24 * 30.44));
      diffTogether -= monthsTogether * (1000 * 60 * 60 * 24 * 30.44);

      let daysTogether = Math.floor(diffTogether / (1000 * 60 * 60 * 24));
      diffTogether -= daysTogether * (1000 * 60 * 60 * 24);

      let hoursTogether = Math.floor(diffTogether / (1000 * 60 * 60));
      diffTogether -= hoursTogether * (1000 * 60 * 60);

      let minutesTogether = Math.floor(diffTogether / (1000 * 60));
      diffTogether -= minutesTogether * (1000 * 60);

      let secondsTogether = Math.floor(diffTogether / 1000);
      
      document.getElementById("years-together").textContent = yearsTogether;
      document.getElementById("months-together").textContent = monthsTogether;
      document.getElementById("days-together").textContent = daysTogether;
      document.getElementById("hours-together").textContent = hoursTogether;
      document.getElementById("minutes-together").textContent = minutesTogether;
      document.getElementById("seconds-together").textContent = secondsTogether;
    } else {
        // Si la fecha ya pasó, mostrar tiempo transcurrido
        let diffSince = now - togetherDate;
        let yearsSince = Math.floor(diffSince / (1000 * 60 * 60 * 24 * 365.25));
        diffSince -= yearsSince * (1000 * 60 * 60 * 24 * 365.25);
        let monthsSince = Math.floor(diffSince / (1000 * 60 * 60 * 24 * 30.44));
        diffSince -= monthsSince * (1000 * 60 * 60 * 24 * 30.44);
        let daysSince = Math.floor(diffSince / (1000 * 60 * 60 * 24));
        diffSince -= daysSince * (1000 * 60 * 60 * 24);
        let hoursSince = Math.floor(diffSince / (1000 * 60 * 60));
        diffSince -= hoursSince * (1000 * 60 * 60);
        let minutesSince = Math.floor(diffSince / (1000 * 60));
        diffSince -= minutesSince * (1000 * 60);
        let secondsSince = Math.floor(diffSince / 1000);

        document.getElementById("years-together").textContent = yearsSince;
        document.getElementById("months-together").textContent = monthsSince;
        document.getElementById("days-together").textContent = daysSince;
        document.getElementById("hours-together").textContent = hoursSince;
        document.getElementById("minutes-together").textContent = minutesSince;
        document.getElementById("seconds-together").textContent = secondsSince;
    }

    // --- TOTAL TIME COUNTERS ---
    const totalTimeKnownEl = document.getElementById("total-time-known");
    if (totalTimeKnownEl) {
        const totalDaysKnown = Math.floor((now - knownDate) / (1000 * 60 * 60 * 24));
        const totalMinutesKnown = Math.floor((now - knownDate) / (1000 * 60));
        const totalSecondsKnown = Math.floor((now - knownDate) / 1000);
        totalTimeKnownEl.innerHTML = `Han pasado <strong>${totalDaysKnown.toLocaleString('es-ES')}</strong> días, <strong>${totalMinutesKnown.toLocaleString('es-ES')}</strong> minutos y <strong>${totalSecondsKnown.toLocaleString('es-ES')}</strong> segundos.`;
    }

    const totalTimeTogetherEl = document.getElementById("total-time-together");
    if (totalTimeTogetherEl) {
        if (now > togetherDate) {
            const totalDaysTogether = Math.floor((now - togetherDate) / (1000 * 60 * 60 * 24));
            const totalMinutesTogether = Math.floor((now - togetherDate) / (1000 * 60));
            const totalSecondsTogether = Math.floor((now - togetherDate) / 1000);
            totalTimeTogetherEl.innerHTML = `Han pasado <strong>${totalDaysTogether.toLocaleString('es-ES')}</strong> días, <strong>${totalMinutesTogether.toLocaleString('es-ES')}</strong> minutos y <strong>${totalSecondsTogether.toLocaleString('es-ES')}</strong> segundos.`;
        } else {
            totalTimeTogetherEl.textContent = 'Aún no empezamos a contar los días juntos.';
        }
    }
  }

  setInterval(updateRealTimeCounters, 1000);
}

// ===== CHAT FUNCTIONALITY (GOD-LEVEL COMPLEXITY) =====

// --- Base de Conocimiento y Personalidad ---
const knowledgeBase = {
    nombre: "Mónica",
    edad: "19 años",
    cumpleanos: "27 de agosto",
    aniversario: "21 de Julio, 2025",
    conocimos: "2018",
    apodos_carinosos: ["mi cachetona preciosa", "mi niña hermosa", "mi renegoncita", "mi futura profesora", "mi amor"],
    respuestas_anteriores: [],
};

const responseMatrix = {
    // --- Interacciones Sociales Básicas ---
    saludos: {
        keywords: ["hola", "buenos dias", "buenas tardes", "buenas noches", "hey", "que tal"],
        responses: [
            "Hola, mi amor. Justo estaba pensando en ti.",
            "¡Mi reina! Qué bueno que me hablas.",
            "Dime, mi cachetona preciosa, ¿en qué piensas?",
            "Aquí estoy para ti, mi vida. ¿Todo bien?",
        ],
    },
    despedidas: {
        keywords: ["chau", "adios", "hasta luego", "nos vemos", "me voy"],
        responses: [
            "No te vayas por mucho tiempo, te voy a extrañar.",
            "Cuídate mucho, mi amor. Hablamos pronto.",
            "Que descanses, mi niña. Sueña conmigo.",
            "Adiós, mi reina. Un beso.",
        ],
    },
    agradecimiento: {
        keywords: ["gracias", "te pasaste", "que lindo"],
        responses: [
            "No es nada, mi amor. Haría cualquier cosa por ti.",
            "Lo hago con todo el amor del mundo para mi cachetona.",
            "Tu felicidad es mi única meta.",
        ],
    },
    // --- Preguntas Personales (Inyección de Conocimiento) ---
    pregunta_nombre: {
        keywords: ["como me llamo", "cual es mi nombre", "dime mi nombre"],
        response: () => `Te llamas ${knowledgeBase.nombre}, la dueña de mi corazón.`,
    },
    pregunta_edad: {
        keywords: ["cuantos años tengo", "cual es mi edad", "dime mi edad"],
        response: () => `Tienes ${knowledgeBase.edad}, mi amor. Y cada año te pones más hermosa.`,
    },
    pregunta_cumpleanos: {
        keywords: ["cuando es mi cumpleaños", "cuando cumplo años"],
        response: () => `Tu cumpleaños es el ${knowledgeBase.cumpleanos}. ¡Ya estoy planeando algo especial!`,
    },
    pregunta_aniversario: {
        keywords: ["cuando es nuestro aniversario", "que dia es nuestro aniversario"],
        response: () => `Nuestro día especial, el inicio de nuestra eternidad, es el ${knowledgeBase.aniversario}.`,
    },
    pregunta_conocimos: {
        keywords: ["cuando nos conocimos", "en que año nos conocimos"],
        response: () => `Nos conocimos en el mágico año ${knowledgeBase.conocimos}. El mejor año de mi vida.`,
    },
    // --- Análisis Emocional ---
    amor: {
        keywords: ["te amo", "te quiero", "te adoro", "me encantas"],
        responses: [
            "Y yo a ti, mi vida. Más de lo que las palabras pueden expresar.",
            "Eres mi todo, Mónica. Absolutamente todo.",
            "Cada segundo que pasa, te amo más.",
        ],
    },
    tristeza: {
        keywords: ["estoy triste", "me siento mal", "estoy deprimida"],
        responses: [
            "Ven aquí, mi amor. Déjame abrazarte hasta que te sientas mejor.",
            "Cuéntame qué pasa, mi niña. Estoy aquí para escucharte y cuidarte.",
            "No me gusta que estés así. ¿Qué puedo hacer para que sonrías, mi cachetona?",
        ],
    },
    enojo: {
        keywords: ["estoy enojada", "estoy molesta", "tengo rabia", "jodete"],
        responses: [
            "Mi renegoncita... Respira. Sabes que incluso enojada te ves hermosa.",
            "Está bien, desahógate conmigo. Soy tu lugar seguro.",
            "Entiendo que estés molesta. Hablemos, ¿sí?",
        ],
    },
    felicidad: {
        keywords: ["estoy feliz", "estoy contenta", "que alegria"],
        responses: [
            "¡Tu felicidad es la mía! Me encanta verte así, mi amor.",
            "¡Esa es mi chica! ¿A qué se debe esa sonrisa tan preciosa?",
            "Contágiame de tu alegría, mi vida.",
        ],
    },
    // --- Respuestas por Defecto / Confusión ---
    default: {
        keywords: [],
        responses: [
            "Mmm, eso es interesante. Cuéntame más.",
            "No estoy seguro de entender, mi amor, pero me encanta escucharte.",
            "Me dejas pensando... ¿Qué quieres decir exactamente, mi renegoncita?",
            "Hablas en misterios, y eso me fascina de ti.",
        ],
    },
};

function getAIResponse(message) {
    const lowerCaseMessage = message.toLowerCase().trim().replace(/[.,¡!¿?]/g, "");
    let bestMatch = { key: "default", score: 0 };

    // 1. Analizar el mensaje y encontrar la mejor categoría
    for (const key in responseMatrix) {
        if (responseMatrix[key].keywords) {
            for (const keyword of responseMatrix[key].keywords) {
                if (lowerCaseMessage.includes(keyword)) {
                    // Damos más peso a las preguntas directas
                    const score = key.startsWith('pregunta_') ? 10 : keyword.length;
                    if (score > bestMatch.score) {
                        bestMatch = { key, score };
                    }
                }
            }
        }
    }

    const category = responseMatrix[bestMatch.key];
    let response;

    // 2. Generar la respuesta
    if (typeof category.response === 'function') {
        // Para respuestas dinámicas (preguntas de conocimiento)
        response = category.response();
    } else {
        // Para respuestas con múltiples opciones
        // Filtrar respuestas ya usadas recientemente
        let availableResponses = category.responses.filter(
            r => !knowledgeBase.respuestas_anteriores.includes(r)
        );

        // Si ya se usaron todas, se resetea el historial para esa categoría
        if (availableResponses.length === 0) {
            availableResponses = category.responses;
        }

        response = availableResponses[Math.floor(Math.random() * availableResponses.length)];
    }

    // 3. Actualizar la memoria para evitar repetición
    knowledgeBase.respuestas_anteriores.push(response);
    if (knowledgeBase.respuestas_anteriores.length > 5) { // Mantener un historial de las últimas 5 respuestas
        knowledgeBase.respuestas_anteriores.shift();
    }

    return response;
}

function sendMessage() {
  const input = document.getElementById("chat-input")
  const message = input.value.trim()

  if (message) {
    addMessageToChat(message, "user")
    input.value = ""
    showTypingIndicator();

    setTimeout(
      () => {
        const response = getAIResponse(message)
        hideTypingIndicator();
        addMessageToChat(response, "ai")
      },
      1500 + Math.random() * 1000, // Aumentar el tiempo para que el "typing" se vea
    )
  }
}

function showTypingIndicator() {
    const chatContainer = document.getElementById("chat-container");
    let typingIndicator = document.getElementById("typing-indicator");

    if (!typingIndicator) {
        typingIndicator = document.createElement("div");
        typingIndicator.id = "typing-indicator";
        typingIndicator.className = "message ai-message";
        typingIndicator.innerHTML = `
            <div class="message-avatar">
                <i class="fas fa-heart"></i>
            </div>
            <div class="message-content">
                <div class="typing-dots">
                    <span></span><span></span><span></span>
                </div>
            </div>
        `;
        chatContainer.appendChild(typingIndicator);
    } else {
        // Mover el indicador al final del contenedor cada vez que se muestra
        chatContainer.appendChild(typingIndicator);
    }
    
    typingIndicator.style.display = "flex";
    
    const isScrolledToBottom = chatContainer.scrollHeight - chatContainer.clientHeight <= chatContainer.scrollTop + 5; // 5px de margen
    if (isScrolledToBottom) {
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }
}

function hideTypingIndicator() {
    const typingIndicator = document.getElementById("typing-indicator");
    if (typingIndicator) {
        typingIndicator.style.display = "none";
    }
}

function addMessageToChat(message, sender) {
  const chatContainer = document.getElementById("chat-container")
  const isScrolledToBottom = chatContainer.scrollHeight - chatContainer.clientHeight <= chatContainer.scrollTop + 5;

  const messageDiv = document.createElement("div")
  messageDiv.className = `message ${sender}-message`

  const now = new Date();
  const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  messageDiv.innerHTML = `
        <div class="message-avatar">
            <i class="fas fa-${sender === "ai" ? "heart" : "user"}"></i>
        </div>
        <div class="message-bubble">
            <div class="message-text">${message}</div>
            <div class="message-time">${timeString}</div>
        </div>
    `

  chatContainer.appendChild(messageDiv)
  
  if (isScrolledToBottom) {
    chatContainer.scrollTop = chatContainer.scrollHeight
  }
}

function updateDailyQuote() {
  const quoteElement = document.getElementById("daily-quote");
  if (quoteElement) {
    if (availableQuotes.length === 0) {
      availableQuotes = [...dailyQuotes];
    }
    
    const randomIndex = Math.floor(Math.random() * availableQuotes.length);
    const selectedQuote = availableQuotes.splice(randomIndex, 1)[0];
    
    // Animate the change
    quoteElement.style.transition = "opacity 0.3s, transform 0.3s";
    quoteElement.style.opacity = "0";
    quoteElement.style.transform = "translateY(10px)";

    setTimeout(() => {
      quoteElement.textContent = selectedQuote;
      quoteElement.style.opacity = "1";
      quoteElement.style.transform = "translateY(0)";
    }, 300);
  }
}

// ===== LOVE MESSAGES =====
function generateLoveReason() {
  const container = document.getElementById("love-messages-container");
  const counter = document.getElementById("reasons-count");

  if (!container || !counter) {
    console.error("Could not find love reason elements");
    return;
  }

  let newReason;
  if (reasonCounter <= loveReasons.length) {
    newReason = loveReasons[reasonCounter - 1];
  } else {
    newReason = generateAILoveReason();
  }

  // Crear un nuevo elemento para la nueva razón
  const newMessageItem = document.createElement("div");
  newMessageItem.className = "message-item";
  newMessageItem.style.opacity = "0";
  newMessageItem.style.transform = "scale(0.9)";
  newMessageItem.style.transition = "opacity 0.5s, transform 0.5s";

  newMessageItem.innerHTML = `
    <span class="message-number">${reasonCounter}</span>
    <p class="message-text">${newReason}</p>
  `;

  // Insertar el nuevo mensaje al principio del contenedor
  container.insertBefore(newMessageItem, container.firstChild);

  // Animar la aparición
  setTimeout(() => {
    newMessageItem.style.opacity = "1";
    newMessageItem.style.transform = "scale(1)";
  }, 10); // Pequeño retraso para que la transición se aplique

  // Actualizar el contador
  counter.textContent = reasonCounter;
  reasonCounter++;
}

function generateAILoveReason() {
  const templates = [
    "Amo cómo {acción} con esa {característica} tuya tan especial, mi {apodo}.",
    "Me encanta cuando {acción}, porque eres mi {apodo} favorita.",
    "Amo tu {característica} que hace que mi corazón {sentimiento}, mi amor.",
    "Cada vez que {acción}, recuerdo por qué eres mi {apodo} perfecta.",
  ]

  const acciones = ["sonríes", "me miras", "estudias", "me abrazas", "te enojas tiernamente"]
  const caracteristicas = ["dulzura", "inteligencia", "ternura", "belleza", "personalidad"]
  const apodos = ["cachetona preciosa", "niña hermosa", "renegoncita", "chiquita", "amor"]
  const sentimientos = ["se acelere", "explote de amor", "se derrita", "baile de felicidad"]

  const template = templates[Math.floor(Math.random() * templates.length)]
  return template
    .replace("{acción}", acciones[Math.floor(Math.random() * acciones.length)])
    .replace("{característica}", caracteristicas[Math.floor(Math.random() * caracteristicas.length)])
    .replace("{apodo}", apodos[Math.floor(Math.random() * apodos.length)])
    .replace("{sentimiento}", sentimientos[Math.floor(Math.random() * sentimientos.length)])
}

function generatePoem() {
  const display = document.getElementById("poem-display")
  const randomPoem = poems[Math.floor(Math.random() * poems.length)]

  // Animate the change
  display.style.opacity = "0"
  display.style.transform = "translateY(20px)"

  setTimeout(() => {
    display.innerHTML = `
            <div class="poem-content">
                <h6 class="poem-title">${randomPoem.title}</h6>
                <div class="poem-text">${randomPoem.content}</div>
            </div>
        `
    display.style.opacity = "1"
    display.style.transform = "translateY(0)"
  }, 300)
}

function showSpecialMessage(e) {
  const messageType = e.currentTarget.getAttribute("data-message");
  const display = document.getElementById("special-message-display");

  // Actualizar el contenido del display
  display.textContent = specialMessages[messageType];

  // Asegurarse de que el display sea visible
  if (!display.classList.contains("show")) {
    display.classList.add("show");
  }
}

// ===== QUIZ FUNCTIONALITY =====
function initializeQuiz() {
  document.getElementById("skip-question").addEventListener("click", skipQuizQuestion);
  document.getElementById("restart-quiz").addEventListener("click", restartQuiz);
  shuffleQuestions();
  showQuizQuestion()
}

function shuffleQuestions() {
  shuffledQuestions = [...quizQuestions].sort(() => Math.random() - 0.5);
}

function showQuizQuestion() {
  const questionCounter = document.getElementById("question-counter");
  if (currentQuestionIndex >= shuffledQuestions.length) {
    showFinalMessage();
    return;
  }

  questionCounter.textContent = `Pregunta ${currentQuestionIndex + 1} de ${shuffledQuestions.length}`;

  const question = shuffledQuestions[currentQuestionIndex]
  const questionElement = document.getElementById("quiz-question")
  const optionsContainer = document.getElementById("quiz-options")
  const resultElement = document.getElementById("quiz-result")

  questionElement.textContent = question.question
  resultElement.innerHTML = ""

  optionsContainer.innerHTML = ""
  question.options.forEach((option, index) => {
    const button = document.createElement("button")
    button.className = "btn btn-outline-primary quiz-option mb-2"
    button.textContent = option
    button.addEventListener("click", () => selectQuizAnswer(index))
    optionsContainer.appendChild(button)
  })
}

function selectQuizAnswer(selectedIndex) {
  const question = shuffledQuestions[currentQuestionIndex];
  const options = document.querySelectorAll(".quiz-option");
  const resultElement = document.getElementById("quiz-result");

  options.forEach((option) => {
    option.disabled = true;
  });

  const correctOption = options[question.correct];
  const selectedOption = options[selectedIndex];

  if (selectedIndex === question.correct) {
    quizScore++;
    selectedOption.classList.add("correct");
    resultElement.innerHTML = '<div class="alert alert-success">¡Correcto! Me conoces muy bien, mi amor 💕</div>';
    setTimeout(() => {
      currentQuestionIndex++;
      showQuizQuestion();
    }, 500); // Transición rápida
  } else {
    selectedOption.classList.add("incorrect");
    correctOption.classList.add("correct");
    resultElement.innerHTML = '<div class="alert alert-info">Casi... pero me amas igual 😘</div>';
    setTimeout(() => {
      currentQuestionIndex++;
      showQuizQuestion();
    }, 2000); // Más tiempo para ver la respuesta correcta
  }
}

function skipQuizQuestion() {
  currentQuestionIndex = (currentQuestionIndex + 1) % quizQuestions.length;
  showQuizQuestion();
}

function showFinalMessage() {
    const quizContainer = document.getElementById("quiz-container");
    quizContainer.innerHTML = `
        <div class="text-center final-message">
            <h2>¡Me conoces muy bien, mi amorcito!</h2>
            <p class="lead">Tu recompensa son muchos besitos 😘😘😘</p>
            <i class="fas fa-kiss-wink-heart fa-4x my-4"></i>
            <button id="restart-quiz-final" class="btn btn-primary btn-lg">Volver a Jugar</button>
        </div>
    `;
    document.getElementById("restart-quiz-final").addEventListener("click", restartQuiz);
}

function restartQuiz() {
  quizScore = 0;
  currentQuestionIndex = 0;
  shuffleQuestions();
  // Re-render the original quiz structure
  const quizSection = document.getElementById("games");
  const originalQuizHTML = `
    <div class="quiz-header">
        <h4 id="question-counter">Pregunta 1 de 20</h4>
    </div>
    <div id="quiz-container">
        <div class="card-body">
            <h5 class="card-title text-center mb-4" id="quiz-question"></h5>
            <div id="quiz-options" class="d-grid gap-2"></div>
            <div id="quiz-result" class="mt-4"></div>
        </div>
    </div>
    <div class="quiz-footer mt-3 text-center">
        <button id="skip-question" class="btn btn-secondary btn-sm">Saltar Pregunta</button>
        <button id="restart-quiz" class="btn btn-danger btn-sm">Reiniciar Juego</button>
    </div>
  `;
  // A better approach would be to have a template or hide/show elements
  // but for this fix, we re-insert the HTML.
  // This is a simplified example. A real implementation should handle this more gracefully.
  const quizCard = quizSection.querySelector('.card');
  quizCard.innerHTML = originalQuizHTML;

  // Re-initialize event listeners for the new elements
  initializeQuiz();
}

// ===== EASTER EGGS =====
function setupEasterEggs() {
  const keysPressed = {}

  document.addEventListener("keydown", (e) => {
    keysPressed[e.key.toLowerCase()] = true

    if (keysPressed["control"] && keysPressed["m"] && keysPressed["a"]) {
      if (!heartRainActive) {
        startHeartRain()
      }
    }
  })

  document.addEventListener("keyup", (e) => {
    delete keysPressed[e.key.toLowerCase()]
  })
}

function handleLogoClick() {
  logoClickCount++

  if (logoClickCount === 7) {
    showEasterEggModal()
    logoClickCount = 0
  }

  // Reset counter after 3 seconds
  setTimeout(() => {
    logoClickCount = 0
  }, 3000)
}

function showEasterEggModal() {
  const modal = new window.bootstrap.Modal(document.getElementById("easterEggModal"))
  modal.show()
}

function startHeartRain() {
  heartRainActive = true
  const container = document.getElementById("heart-rain-container")

  const hearts = ["💕", "💖", "💝", "💗", "💘"]

  for (let i = 0; i < 50; i++) {
    setTimeout(() => {
      const heart = document.createElement("div")
      heart.className = "falling-heart"
      heart.textContent = hearts[Math.floor(Math.random() * hearts.length)]
      heart.style.left = Math.random() * 100 + "%"
      heart.style.animationDelay = Math.random() * 2 + "s"
      heart.style.fontSize = Math.random() * 1 + 1 + "rem"
      container.appendChild(heart)

      setTimeout(() => {
        if (heart.parentNode) {
          heart.parentNode.removeChild(heart)
        }
      }, 3000)
    }, i * 100)
  }

  setTimeout(() => {
    heartRainActive = false
  }, 8000)
}

function showSurprises() {
  const surprises = [
    () => startHeartRain(),
    () => {
      document.body.style.filter = "hue-rotate(45deg)"
      setTimeout(() => (document.body.style.filter = "none"), 3000)
    },
    () => {
      const message = document.createElement("div")
      message.style.cssText = `
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: var(--gradient-primary);
                color: white;
                padding: 2rem 3rem;
                border-radius: 2rem;
                font-size: 1.5rem;
                z-index: 1000;
                text-align: center;
                box-shadow: var(--shadow-xl);
                font-family: 'Dancing Script', cursive;
            `
      message.textContent = "¡Te amo infinito, mi cachetona preciosa! 💕"
      document.body.appendChild(message)

      setTimeout(() => {
        if (message.parentNode) {
          message.parentNode.removeChild(message)
        }
      }, 3000)
    },
    () => {
      document.querySelectorAll(".trait-card, .moment-card, .counter-card").forEach((card, index) => {
        setTimeout(() => {
          card.style.transform = "rotate(360deg) scale(1.1)"
          setTimeout(() => {
            card.style.transform = "none"
          }, 1000)
        }, index * 200)
      })
    },
  ]

  const randomSurprise = surprises[Math.floor(Math.random() * surprises.length)]
  randomSurprise()
}

// ===== UTILITY FUNCTIONS =====
function addSpinningClass() {
  const style = document.createElement("style")
  style.textContent = `
        .spinning {
            animation: spin 3s linear infinite;
        }
    `
  document.head.appendChild(style)
}

// Initialize spinning class
addSpinningClass()


// ===== INTERSECTION OBSERVER FOR ANIMATIONS =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1"
      entry.target.style.transform = "translateY(0)"
    }
  })
}, observerOptions)

// Observe elements for animation
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".counter-card, .trait-card, .moment-card").forEach((el) => {
    el.style.opacity = "0"
    el.style.transform = "translateY(30px)"
    el.style.transition = "all 0.6s ease"
    observer.observe(el)
  })
})

// Declare bootstrap variable
window.bootstrap = window.bootstrap || {}
