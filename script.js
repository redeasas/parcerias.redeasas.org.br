const menuToggle = document.querySelector("[data-menu-toggle]");
const nav = document.querySelector("[data-nav]");
const form = document.querySelector("[data-contact-form]");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      nav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
}

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const body = [
      `Nome: ${data.get("nome") || ""}`,
      `Empresa: ${data.get("empresa") || ""}`,
      `Telefone/WhatsApp: ${data.get("telefone") || ""}`,
      `E-mail: ${data.get("email") || ""}`,
      `Tipo de interesse: ${data.get("interesse") || ""}`,
      "",
      "Mensagem:",
      `${data.get("mensagem") || ""}`,
    ].join("\n");
    const subject = `Contato pelo site - ${data.get("interesse") || "REDE ASAS BRASIL"}`;
    window.location.href = `mailto:contato@redeasas.org.br?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}
