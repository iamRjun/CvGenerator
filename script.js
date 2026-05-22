const buttons = document.querySelectorAll(".section-header");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const section = button.parentElement;

    if (section.classList.contains("collapsed")) {
      section.classList.remove("collapsed");
      section.classList.add("open");
    } else {
      section.classList.remove("open");
      section.classList.add("collapsed");
    }
  });
});
