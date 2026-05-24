const buttons = document.querySelectorAll(".section-header");
const chevrons = document.querySelectorAll(".chevron");

buttons.forEach((button, index) => {
  button.addEventListener("click", () => {
    const section = button.parentElement;
    const chevron = chevrons[index];

    if (section.classList.contains("collapsed")) {
      section.classList.remove("collapsed");
      section.classList.add("open");
      chevron.classList.add("rotate");
    } else {
      section.classList.remove("open");
      section.classList.add("collapsed");
      chevron.classList.remove("rotate");
    }
  });
});
