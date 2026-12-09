const form = document.getElementById("chatForm");
const input = document.getElementById("messageInput");
const conversation = document.getElementById("conversation");
const welcome = document.getElementById("welcome");

const responses = [
  {
    keywords: ["mars", "marte", "planeta", "viaje"],
    text: "Marte es el destino de Carlos. La misión busca demostrar que la humanidad puede colonizar otro planeta y no depender únicamente de la Tierra."
  },
  {
    keywords: ["john", "reynolds", "amigo"],
    text: "John Reynolds es el amigo de Carlos: un físico e ingeniero brillante y analítico que ayuda a diseñar los sistemas de propulsión de la nave INFINITY."
  },
  {
    keywords: ["agi", "inteligencia", "artificial"],
    text: "La AGI ayuda a Carlos a analizar alternativas y resolver problemas de ingeniería con mucha mayor rapidez. Sus investigaciones permiten ahorrar aproximadamente dos años de trabajo."
  },
  {
    keywords: ["fusión", "nuclear", "reactor", "propulsión"],
    text: "La INFINITY II GEN usa fusión nuclear. Su reactor combina deuterio y helio-3 y emplea helio calentado por fusión como propelente, con control magnético del plasma y protección para la tripulación."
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
  return "Puedo ayudarte a explorar esa idea. Para una explicación científica clara, dime qué concepto quieres comprender y qué parte te resulta más difícil.";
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
