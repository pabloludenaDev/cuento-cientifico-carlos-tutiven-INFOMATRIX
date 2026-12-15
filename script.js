const form = document.getElementById("chatForm");
const input = document.getElementById("messageInput");
const conversation = document.getElementById("conversation");
const welcome = document.getElementById("welcome");

const responses = [
  {
    keywords: ["quién es carlos", "carlos tutiven", "autor", "protagonista", "promesa"],
    text: "Carlos Tutiven es el protagonista. Es un joven científico perseverante y curioso que quiere lograr que la humanidad llegue a Marte y pueda vivir en otro planeta."
  },
  {
    keywords: ["john", "reynolds", "amigo", "piloto"],
    text: "John Reynolds es el amigo y colega de Carlos. Es físico, perfeccionista e ingenioso. Además, fue el piloto de la INFINITY I GEN."
  },
  {
    keywords: ["investigación", "investigacion", "nave", "trayectoria", "cápsula", "capsula", "capítulo i", "capitulo i"],
    text: "En el Capítulo I, Carlos diseña la propulsión y John calcula la trayectoria. John propone una cápsula independiente con oxígeno, navegación y comunicación para protegerlos ante una emergencia."
  },
  {
    keywords: ["infinity i", "hidrógeno", "hidrogeno", "oxígeno", "oxigeno", "motor químico", "motor quimico", "capítulo ii", "capitulo ii"],
    text: "La INFINITY I GEN usa hidrógeno y oxígeno líquidos. Su combustión produce gases calientes que salen por la tobera y empujan la nave hacia delante."
  },
  {
    keywords: ["accidente", "explosión", "explosion", "capítulo iii", "capitulo iii", "murió", "murio"],
    text: "Durante la prueba, una falla provocó una explosión que destruyó gran parte de la INFINITY I GEN. John desapareció y todos creyeron que había muerto, pero Carlos decidió continuar el proyecto por él."
  },
  {
    keywords: ["agi", "inteligencia artificial", "nueva esperanza", "capítulo iv", "capitulo iv"],
    text: "Carlos encontró investigaciones de John sobre inteligencia artificial general. La AGI ayudó a comparar diseños y hacer simulaciones, con las que descubrió que la fusión nuclear podía ser una nueva opción."
  },
  {
    keywords: ["fusión", "fusion", "nuclear", "reactor", "plasma", "infinity ii", "capítulo v", "capitulo v", "eureka"],
    text: "La INFINITY II GEN usa fusión nuclear. El reactor calienta un propelente que se expulsa para impulsar la nave. Campos magnéticos contienen el plasma y existen sistemas de enfriamiento y protección contra radiación."
  },
  {
    keywords: ["señal", "senal", "cápsula", "capsula", "john está vivo", "john vivo", "capítulo vi", "capitulo vi"],
    text: "Una señal luminosa mostró que la cápsula de John se había alejado de la explosión. Los satélites detectaron la cápsula en Marte, y Carlos comenzó el viaje para buscarlo."
  },
  {
    keywords: ["llegada", "salvó", "salvo", "sobrevivió", "sobrevivio", "abrazo", "capítulo vii", "capitulo vii", "más allá", "mas alla", "final"],
    text: "Carlos llegó a Marte después de nueve meses y recibió una débil señal de radio. Encontró a John junto a la cápsula. John había sobrevivido usando oxígeno, provisiones, agua reciclada, paneles solares y un refugio presurizado."
  },
  {
    keywords: ["marte", "viaje", "planeta", "misión", "mision", "sueño", "mensaje", "consejo", "valentía", "valentia"],
    text: "La misión de Carlos era demostrar que la humanidad podía llegar y vivir en otro planeta. Su consejo final es que toda meta es posible si tenemos la valentía de empezar."
  }
];

function createMessage(text, role) {
  const row = document.createElement("div");
  row.className = `message-row ${role}`;
  const bubble = document.createElement("div");
  bubble.className = "message";
  bubble.textContent = text;
  row.appendChild(bubble);
  conversation.appendChild(row);
  conversation.scrollTop = conversation.scrollHeight;
}

function getResponse(message) {
  const lower = message.toLowerCase();
  const match = responses.find((item) =>
    item.keywords.some((keyword) => lower.includes(keyword))
  );

  if (match) return match.text;
  return "No estoy seguro con esa pregunta. Prueba preguntando sobre Carlos, John, la INFINITY I GEN, la AGI, la fusión nuclear, la cápsula o la llegada a Marte.";
}

function sendMessage(text) {
  const message = text.trim();
  if (!message) return;

  if (welcome) welcome.remove();
  createMessage(message, "user");
  input.value = "";
  input.style.height = "36px";

  const row = document.createElement("div");
  row.className = "message-row assistant";
  const bubble = document.createElement("div");
  bubble.className = "message typing";
  bubble.innerHTML = "<span></span><span></span><span></span>";
  row.appendChild(bubble);
  conversation.appendChild(row);
  conversation.scrollTop = conversation.scrollHeight;

  window.setTimeout(() => {
    bubble.className = "message";
    bubble.textContent = getResponse(message);
    conversation.scrollTop = conversation.scrollHeight;
  }, 650);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  sendMessage(input.value);
});

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    sendMessage(input.value);
  }
});

document.querySelectorAll(".suggestion").forEach((button) => {
  button.addEventListener("click", () => sendMessage(button.dataset.prompt));
});
