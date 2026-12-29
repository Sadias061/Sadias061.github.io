const languageButton = document.querySelector(".language-switch");
const translatable = document.querySelectorAll("[data-fr][data-en]");
let language = "fr";

languageButton.addEventListener("click", () => {
  language = language === "fr" ? "en" : "fr";
  document.documentElement.lang = language;
  translatable.forEach((element) => {
    element.innerHTML = element.dataset[language];
  });
  languageButton.innerHTML = `${language === "fr" ? "EN" : "FR"} <span>↗</span>`;
  languageButton.setAttribute(
    "aria-label",
    language === "fr" ? "Switch language to English" : "Passer le site en français",
  );
});

document.querySelector("#year").textContent = new Date().getFullYear();

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 },
);

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});
