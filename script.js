// PRINT FUNCTIONALITY
const printBtn = document.querySelector(".btn-first");
if (printBtn) {
  printBtn.addEventListener("click", () => {
    window.print();
  });
}

// PDF DOWNLOAD FUNCTIONALITY
const downloadBtn = document.querySelector(".btn-second");
if (downloadBtn) {
  downloadBtn.addEventListener("click", () => {
    downloadCVAsPDF();
  });
}

function downloadCVAsPDF() {
  const cvPage = document.querySelector(".cv-page");
  if (!cvPage) {
    alert("CV page not found");
    return;
  }

  // Show loading indicator
  const loader = showLoadingIndicator();

  // Store original styles to restore later
  const originalStyles = {
    width: cvPage.style.width,
    minHeight: cvPage.style.minHeight,
    boxShadow: cvPage.style.boxShadow,
    margin: cvPage.style.margin,
    background: cvPage.style.background,
    padding: cvPage.style.padding,
  };

  // Prepare CV page for capture
  cvPage.style.width = "850px";
  cvPage.style.minHeight = "auto";
  cvPage.style.boxShadow = "none";
  cvPage.style.margin = "0 auto";
  cvPage.style.background = "white";

  // Small delay to ensure styles are applied
  setTimeout(() => {
    html2canvas(cvPage, {
      scale: 2.5,
      backgroundColor: "#ffffff",
      logging: false,
      useCORS: true,
      windowWidth: cvPage.scrollWidth,
      windowHeight: cvPage.scrollHeight,
    })
      .then((canvas) => {
        const { jsPDF } = window.jspdf;
        const imgWidth = 210; // A4 width in mm
        const pageHeight = 297; // A4 height in mm
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        const imgData = canvas.toDataURL("image/png");
        const pdf = new jsPDF("p", "mm", "a4");

        if (imgHeight <= pageHeight) {
          pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);
        } else {
          let heightLeft = imgHeight;
          let position = 0;
          pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
          heightLeft -= pageHeight;
          position -= pageHeight;
          while (heightLeft > 0) {
            pdf.addPage();
            pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;
            position -= pageHeight;
          }
        }

        pdf.save("my-cv.pdf");
        restoreStyles(cvPage, originalStyles);
        removeLoadingIndicator(loader);
      })
      .catch((error) => {
        console.error("PDF generation error:", error);
        alert("There was an error generating the PDF. Please try again.");
        restoreStyles(cvPage, originalStyles);
        removeLoadingIndicator(loader);
      });
  }, 100);
}

// Helper function to show loading indicator
function showLoadingIndicator() {
  const loader = document.createElement("div");
  loader.id = "pdf-loader";
  loader.innerHTML = `
    <div class="loader-content">
      <div class="loader-spinner"></div>
      <p>Generating PDF...</p>
      <p class="loader-note">Please wait, this may take a few seconds.</p>
    </div>
  `;
  loader.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.8);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 9999;
    font-family: system-ui, sans-serif;
  `;
  document.body.appendChild(loader);
  return loader;
}

// Helper function to remove loading indicator
function removeLoadingIndicator(loader) {
  if (loader && loader.remove) {
    loader.remove();
  }
}

// Helper function to restore original styles
function restoreStyles(element, styles) {
  element.style.width = styles.width;
  element.style.minHeight = styles.minHeight;
  element.style.boxShadow = styles.boxShadow;
  element.style.margin = styles.margin;
  element.style.background = styles.background;
  element.style.padding = styles.padding;
}

// ========== SECTION COLLAPSE ==========
const buttons = document.querySelectorAll(".section-header");
const chevrons = document.querySelectorAll(".chevron");

buttons.forEach((button, index) => {
  button.addEventListener("click", (e) => {
    // Prevent collapse when clicking on add buttons
    if (
      e.target.closest("#addWorkBtn") ||
      e.target.closest("#addEducationBtn") ||
      e.target.closest("#addProjectBtn")
    )
      return;

    const section = button.parentElement;
    const chevron = chevrons[index];

    if (section.classList.contains("collapsed")) {
      section.classList.remove("collapsed");
      section.classList.add("open");
      if (chevron) chevron.classList.add("rotate");
    } else {
      section.classList.remove("open");
      section.classList.add("collapsed");
      if (chevron) chevron.classList.remove("rotate");
    }
  });
});

// ICON FUNCTIONS
function createIcon(pathsData, width = 18, height = 18) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("width", width);
  svg.setAttribute("height", height);
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2");

  if (Array.isArray(pathsData)) {
    pathsData.forEach((pathData) => {
      const path = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "path",
      );
      path.setAttribute("d", pathData);
      svg.appendChild(path);
    });
  } else {
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", pathsData);
    svg.appendChild(path);
  }
  return svg;
}

// SVG paths for contact icons
const emailPaths = [
  "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z",
  "M22 6l-10 7L2 6",
];

const phonePath =
  "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z";

const locationPaths = [
  "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z",
  "M12 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
];

const linkedinPaths = [
  "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",
  "M2 9h4v12H2z",
  "M4 4a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
];

const portfolioPath =
  "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z";

// Contact item functions
function createContactItem(icon, text, fieldType) {
  const contactItem = document.createElement("div");
  contactItem.className = `cv-contact-item ${fieldType}`;
  contactItem.appendChild(icon);
  const textNode = document.createTextNode(text);
  contactItem.appendChild(textNode);
  return contactItem;
}

function updateContactField(fieldId, fieldType, icon, getDisplayText) {
  const input = document.getElementById(fieldId);
  const contactContainer = document.querySelector(".cv-contact");
  const existingItem = document.querySelector(`.cv-contact-item.${fieldType}`);

  if (!input) return;
  const value = input.value.trim();

  if (value === "") {
    if (existingItem) existingItem.remove();
  } else {
    const displayText = getDisplayText ? getDisplayText(value) : value;
    if (existingItem) {
      existingItem.innerHTML = "";
      existingItem.appendChild(icon);
      existingItem.appendChild(document.createTextNode(displayText));
    } else {
      const newItem = createContactItem(icon, displayText, fieldType);
      contactContainer.appendChild(newItem);
    }
  }
}

// PERSONAL INFO
const nameInput = document.getElementById("fullName");
const cvName = document.querySelector(".cv-name");
if (nameInput && cvName) {
  nameInput.addEventListener("input", () => {
    cvName.textContent = nameInput.value === "" ? "Your Name" : nameInput.value;
  });
}

const titleInput = document.getElementById("title");
const cvTitle = document.querySelector(".cv-title");
if (titleInput && cvTitle) {
  titleInput.addEventListener("input", () => {
    cvTitle.textContent =
      titleInput.value === "" ? "Your Professional Title" : titleInput.value;
  });
}

const emailInput = document.getElementById("email");
if (emailInput) {
  emailInput.addEventListener("input", () => {
    const emailIcon = createIcon(emailPaths);
    updateContactField("email", "email-field", emailIcon, (val) => val);
  });
}

const phoneInput = document.getElementById("phone");
if (phoneInput) {
  phoneInput.addEventListener("input", () => {
    const phoneIcon = createIcon(phonePath);
    updateContactField("phone", "phone-field", phoneIcon, (val) => val);
  });
}

const locationInput = document.getElementById("location");
if (locationInput) {
  locationInput.addEventListener("input", () => {
    const locationIcon = createIcon(locationPaths);
    updateContactField(
      "location",
      "location-field",
      locationIcon,
      (val) => val,
    );
  });
}

const linkedinInput = document.getElementById("linkedin");
if (linkedinInput) {
  linkedinInput.addEventListener("input", () => {
    const linkedinIcon = createIcon(linkedinPaths);
    updateContactField(
      "linkedin",
      "linkedin-field",
      linkedinIcon,
      (val) => val,
    );
  });
}

const portfolioInput = document.getElementById("portfolio");
if (portfolioInput) {
  portfolioInput.addEventListener("input", () => {
    const portfolioIcon = createIcon(portfolioPath);
    updateContactField(
      "portfolio",
      "portfolio-field",
      portfolioIcon,
      (val) => val,
    );
  });
}

// Professional Summary
const summaryInput = document.getElementById("summary");

function getSummaryHTML() {
  const summaryText = summaryInput?.value.trim() || "";
  if (summaryText === "") return "";
  return `
    <div class="cv-section">
      <h2 class="cv-section-title">Professional Summary</h2>
      <p class="cv-summary">${escapeHtml(summaryText)}</p>
    </div>
  `;
}

// HELPER FUNCTIONS
function escapeHtml(str) {
  if (!str) return "";
  return str.replace(/[&<>]/g, function (m) {
    if (m === "&") return "&amp;";
    if (m === "<") return "&lt;";
    if (m === ">") return "&gt;";
    return m;
  });
}

// MASTER RENDER FUNCTION
function renderAllSections() {
  const cvSection = document.querySelector(".cv-section");
  if (!cvSection) return;
  let finalHTML = "";

  // Add Professional Summary first (above work experience)
  const summaryHTML = getSummaryHTML();
  if (summaryHTML) finalHTML += summaryHTML;

  // Then Work Experience
  const workHTML = getWorkExperienceHTML();
  if (workHTML) finalHTML += workHTML;

  // Then Education
  const educationHTML = getEducationHTML();
  if (educationHTML) finalHTML += educationHTML;

  // Then Skills
  const skillsHTML = getSkillsHTML();
  if (skillsHTML) finalHTML += skillsHTML;

  // Then Projects
  const projectsHTML = getProjectsHTML();
  if (projectsHTML) finalHTML += projectsHTML;

  cvSection.innerHTML = finalHTML;
}

// Add event listener for summary input
if (summaryInput) {
  summaryInput.addEventListener("input", () => {
    renderAllSections();
  });
}

// WORK EXPERIENCE HTML GENERATION
function getWorkExperienceHTML() {
  const workFormsContainer = document.querySelector(
    ".form-section .dynamic-section",
  );
  if (!workFormsContainer) return "";
  const allForms = workFormsContainer.querySelectorAll(".dynamic-item");
  let hasAnyVisible = false;
  let experiencesHTML = "";

  allForms.forEach((form) => {
    const company = form.querySelector(".work-company")?.value || "";
    const position = form.querySelector(".work-position")?.value || "";
    const startDate = form.querySelector(".work-start-date")?.value || "";
    const endDate = form.querySelector(".work-end-date")?.value || "";
    const description = form.querySelector(".work-description")?.value || "";
    const isCurrent = form.querySelector(".work-current")?.checked || false;

    if (company.trim() !== "" || position.trim() !== "") {
      hasAnyVisible = true;
      let dateRange = "";
      if (startDate && isCurrent) dateRange = `${startDate} - Present`;
      else if (startDate && endDate) dateRange = `${startDate} - ${endDate}`;
      else if (startDate) dateRange = startDate;

      experiencesHTML += `
        <div class="cv-item">
          <div class="cv-item-header">
            <div>
              <h3 class="cv-item-title">${escapeHtml(company) || "Position"}</h3>
              ${position ? `<p class="cv-item-subtitle">${escapeHtml(position)}</p>` : ""}
            </div>
            ${dateRange ? `<span class="cv-item-date">${escapeHtml(dateRange)}</span>` : ""}
          </div>
          ${description ? `<p class="cv-item-description">${escapeHtml(description)}</p>` : ""}
        </div>
      `;
    }
  });

  return hasAnyVisible
    ? `<div class="cv-section"><h2 class="cv-section-title">Work Experience</h2>${experiencesHTML}</div>`
    : "";
}

// EDUCATION HTML GENERATION
function getEducationHTML() {
  const educationFormsContainer = document.querySelectorAll(
    ".form-section .dynamic-section",
  )[1];
  if (!educationFormsContainer) return "";
  const allForms = educationFormsContainer.querySelectorAll(".dynamic-item");
  let hasAnyVisible = false;
  let educationHTML = "";

  allForms.forEach((form) => {
    const institution = form.querySelector(".edu-institution")?.value || "";
    const degree = form.querySelector(".edu-degree")?.value || "";
    const field = form.querySelector(".edu-field")?.value || "";
    const startDate = form.querySelector(".edu-start-date")?.value || "";
    const endDate = form.querySelector(".edu-end-date")?.value || "";
    const isCurrent = form.querySelector(".edu-current")?.checked || false;

    if (institution.trim() !== "" || degree.trim() !== "") {
      hasAnyVisible = true;
      let dateRange = "";
      if (startDate && isCurrent) dateRange = `${startDate} - Present`;
      else if (startDate && endDate) dateRange = `${startDate} - ${endDate}`;
      else if (startDate) dateRange = startDate;

      let degreeDisplay = "";
      if (degree && field)
        degreeDisplay = `${escapeHtml(degree)} in ${escapeHtml(field)}`;
      else if (degree) degreeDisplay = escapeHtml(degree);
      else if (field) degreeDisplay = escapeHtml(field);

      educationHTML += `
        <div class="cv-item">
          <div class="cv-item-header">
            <div>
              <h3 class="cv-item-title">${escapeHtml(institution) || "Institution"}</h3>
              ${degreeDisplay ? `<p class="cv-item-subtitle">${degreeDisplay}</p>` : ""}
            </div>
            ${dateRange ? `<span class="cv-item-date">${escapeHtml(dateRange)}</span>` : ""}
          </div>
        </div>
      `;
    }
  });

  return hasAnyVisible
    ? `<div class="cv-section"><h2 class="cv-section-title">Education</h2>${educationHTML}</div>`
    : "";
}

// SKILLS HTML GENERATION
function getSkillsHTML() {
  const listContainer = document.querySelector(".skills-list");
  if (!listContainer) return "";
  const allSkills = listContainer.querySelectorAll(".skill-tag span");
  if (allSkills.length === 0) return "";

  let skillsHTML = `<div class="cv-section"><h2 class="cv-section-title">Skills</h2><div class="cv-skills">`;
  allSkills.forEach((skill) => {
    skillsHTML += `<div class="cv-skill">${escapeHtml(skill.textContent)}</div>`;
  });
  skillsHTML += `</div></div>`;
  return skillsHTML;
}

// PROJECTS HTML GENERATION
function getProjectsHTML() {
  const projectsContainer = document.querySelectorAll(
    ".form-section .dynamic-section",
  )[2];
  if (!projectsContainer) return "";
  const allForms = projectsContainer.querySelectorAll(".dynamic-item");
  let hasAnyVisible = false;
  let projectsHTML = "";

  allForms.forEach((form) => {
    const projectName = form.querySelector(".project-name")?.value || "";
    const description = form.querySelector(".project-description")?.value || "";
    const technologies = form.querySelector(".project-tech")?.value || "";
    const projectLink = form.querySelector(".project-link")?.value || "";

    if (projectName.trim() !== "") {
      hasAnyVisible = true;
      projectsHTML += `
        <div class="cv-project">
          <h3 class="cv-project-name">${escapeHtml(projectName)}</h3>
          ${description ? `<p class="cv-project-description">${escapeHtml(description)}</p>` : ""}
          ${technologies ? `<p class="cv-project-tech">Technologies: ${escapeHtml(technologies)}</p>` : ""}
          ${projectLink ? `<a href="${escapeHtml(projectLink)}" class="cv-project-link" target="_blank" rel="noopener noreferrer">View Project →</a>` : ""}
        </div>
      `;
    }
  });

  return hasAnyVisible
    ? `<div class="cv-section"><h2 class="cv-section-title">Projects</h2>${projectsHTML}</div>`
    : "";
}

// WORK EXPERIENCE DYNAMIC FORMS
let experienceCounter = 1;

function updateRemoveButtonsVisibility() {
  const workSection = document.querySelector(".form-section .dynamic-section");
  if (!workSection) return;
  const allExperiences = workSection.querySelectorAll(".dynamic-item");
  allExperiences.forEach((exp, index) => {
    const btn = exp.querySelector(".btn-remove-item");
    if (btn) btn.style.display = allExperiences.length > 1 ? "flex" : "none";
    const numberSpan = exp.querySelector(".item-number");
    if (numberSpan) numberSpan.textContent = `Experience #${index + 1}`;
  });
}

function createWorkForm(experienceNumber = 1) {
  const workItem = document.createElement("div");
  workItem.className = "dynamic-item";
  workItem.innerHTML = `
    <div class="item-header">
      <span class="item-number">Experience #${experienceNumber}</span>
      <button class="btn-remove-item" type="button" title="Remove">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M18 6L6 18M6 6l12 12"/>
        </svg>
      </button>
    </div>
    <div class="form-grid">
      <div class="form-group"><label>Company *</label><input type="text" class="work-company" placeholder="Company"></div>
      <div class="form-group"><label>Position *</label><input type="text" class="work-position" placeholder="Position"></div>
      <div class="form-group"><label>Start Date</label><input type="month" class="work-start-date"></div>
      <div class="form-group"><label>End Date</label><input type="month" class="work-end-date"></div>
      <div class="form-group full-width"><label>Description</label><textarea class="work-description" rows="4" placeholder="Describe your responsibilities and achievements..."></textarea></div>
      <div class="form-group full-width"><label class="checkbox-label"><input type="checkbox" class="work-current"><span>I currently work here</span></label></div>
    </div>
  `;

  workItem.querySelectorAll("input, textarea").forEach((input) => {
    input.addEventListener("input", () => renderAllSections());
  });

  const removeBtn = workItem.querySelector(".btn-remove-item");
  if (removeBtn) {
    removeBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      workItem.remove();
      updateRemoveButtonsVisibility();
      const container = document.querySelector(
        ".form-section .dynamic-section",
      );
      if (container)
        experienceCounter =
          container.querySelectorAll(".dynamic-item").length + 1;
      renderAllSections();
    });
  }

  const currentCheckbox = workItem.querySelector(".work-current");
  const endDateInput = workItem.querySelector(".work-end-date");
  if (currentCheckbox && endDateInput) {
    currentCheckbox.addEventListener("change", (e) => {
      endDateInput.disabled = e.target.checked;
      if (e.target.checked) endDateInput.value = "";
      renderAllSections();
    });
  }
  return workItem;
}

function addWorkExperience() {
  const container = document.querySelector(".form-section .dynamic-section");
  if (!container) return;
  const newWork = createWorkForm(experienceCounter);
  container.appendChild(newWork);
  experienceCounter++;
  newWork.scrollIntoView({ behavior: "smooth", block: "center" });
  updateRemoveButtonsVisibility();
  renderAllSections();
}

function initializeWorkSection() {
  const container = document.querySelector(".form-section .dynamic-section");
  if (container && container.children.length === 0) {
    container.appendChild(createWorkForm(1));
    experienceCounter = 2;
    updateRemoveButtonsVisibility();
    renderAllSections();
  }
}

const addWorkBtn = document.getElementById("addWorkBtn");
if (addWorkBtn) {
  const newBtn = addWorkBtn.cloneNode(true);
  addWorkBtn.parentNode.replaceChild(newBtn, addWorkBtn);
  newBtn.addEventListener("click", (e) => {
    e.preventDefault();
    addWorkExperience();
  });
}

// EDUCATION DYNAMIC FORMS
let educationCounter = 1;

function updateEducationRemoveButtonsVisibility() {
  const educationContainer = document.querySelectorAll(
    ".form-section .dynamic-section",
  )[1];
  if (!educationContainer) return;
  const allEducations = educationContainer.querySelectorAll(".dynamic-item");
  allEducations.forEach((exp, index) => {
    const btn = exp.querySelector(".btn-remove-item");
    if (btn) btn.style.display = allEducations.length > 1 ? "flex" : "none";
    const numberSpan = exp.querySelector(".item-number");
    if (numberSpan) numberSpan.textContent = `Education #${index + 1}`;
  });
}

function createEducationForm(educationNumber = 1) {
  const educationItem = document.createElement("div");
  educationItem.className = "dynamic-item";
  educationItem.innerHTML = `
    <div class="item-header">
      <span class="item-number">Education #${educationNumber}</span>
      <button class="btn-remove-item" type="button" title="Remove">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
      </button>
    </div>
    <div class="form-grid">
      <div class="form-group"><label>Institution Name *</label><input type="text" class="edu-institution" placeholder="University Name"></div>
      <div class="form-group"><label>Degree *</label><input type="text" class="edu-degree" placeholder="e.g., Bachelor of Science"></div>
      <div class="form-group"><label>Field of Study</label><input type="text" class="edu-field" placeholder="e.g., Computer Science"></div>
      <div class="form-group"><label>Start Date</label><input type="month" class="edu-start-date"></div>
      <div class="form-group"><label>End Date</label><input type="month" class="edu-end-date"></div>
      <div class="form-group full-width"><label class="checkbox-label"><input type="checkbox" class="edu-current"><span>I currently study here</span></label></div>
    </div>
  `;

  educationItem.querySelectorAll("input, textarea").forEach((input) => {
    input.addEventListener("input", () => renderAllSections());
  });

  const removeBtn = educationItem.querySelector(".btn-remove-item");
  if (removeBtn) {
    removeBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      educationItem.remove();
      updateEducationRemoveButtonsVisibility();
      const container = document.querySelectorAll(
        ".form-section .dynamic-section",
      )[1];
      if (container)
        educationCounter =
          container.querySelectorAll(".dynamic-item").length + 1;
      renderAllSections();
    });
  }

  const currentCheckbox = educationItem.querySelector(".edu-current");
  const endDateInput = educationItem.querySelector(".edu-end-date");
  if (currentCheckbox && endDateInput) {
    currentCheckbox.addEventListener("change", (e) => {
      endDateInput.disabled = e.target.checked;
      if (e.target.checked) endDateInput.value = "";
      renderAllSections();
    });
  }
  return educationItem;
}

function addEducation() {
  const container = document.querySelectorAll(
    ".form-section .dynamic-section",
  )[1];
  if (!container) return;
  const newEducation = createEducationForm(educationCounter);
  container.appendChild(newEducation);
  educationCounter++;
  newEducation.scrollIntoView({ behavior: "smooth", block: "center" });
  updateEducationRemoveButtonsVisibility();
  renderAllSections();
}

function initializeEducationSection() {
  const container = document.querySelectorAll(
    ".form-section .dynamic-section",
  )[1];
  if (container && container.children.length === 0) {
    container.appendChild(createEducationForm(1));
    educationCounter = 2;
    updateEducationRemoveButtonsVisibility();
    renderAllSections();
  }
}

const addEducationBtn = document.getElementById("addEducationBtn");
if (addEducationBtn) {
  const newBtn = addEducationBtn.cloneNode(true);
  addEducationBtn.parentNode.replaceChild(newBtn, addEducationBtn);
  newBtn.addEventListener("click", (e) => {
    e.preventDefault();
    addEducation();
  });
}

// SKILLS DYNAMIC FORMS
const skillsContainer = document.querySelector(".skills-container");
const skillsInput = document.querySelector(".skills-container input");
const addSkillsBtn = document.querySelector(".skills-container button");

addSkillsBtn.addEventListener("click", () => addToSkillsList());

function addToSkillsList() {
  const skillText = skillsInput.value.trim();
  if (skillText === "") return;

  let listContainer = document.querySelector(".skills-list");
  if (!listContainer) {
    listContainer = document.createElement("div");
    listContainer.className = "skills-list";
    skillsContainer.appendChild(listContainer);
  }

  const skillTag = document.createElement("div");
  skillTag.className = "skill-tag";
  skillTag.innerHTML = `<span>${escapeHtml(skillText)}</span><button type="button">×</button>`;

  skillTag.querySelector("button").addEventListener("click", () => {
    skillTag.remove();
    if (listContainer.children.length === 0) listContainer.remove();
    renderAllSections();
  });

  listContainer.appendChild(skillTag);
  skillsInput.value = "";
  renderAllSections();
}

// PROJECTS DYNAMIC FORMS
let projectCounter = 1;

function updateProjectRemoveButtonsVisibility() {
  const projectContainer = document.querySelectorAll(
    ".form-section .dynamic-section",
  )[2];
  if (!projectContainer) return;
  const allProjects = projectContainer.querySelectorAll(".dynamic-item");
  allProjects.forEach((exp, index) => {
    const btn = exp.querySelector(".btn-remove-item");
    if (btn) btn.style.display = allProjects.length > 1 ? "flex" : "none";
    const numberSpan = exp.querySelector(".item-number");
    if (numberSpan) numberSpan.textContent = `Project #${index + 1}`;
  });
}

function createProjectForm(projectNumber = 1) {
  const projectItem = document.createElement("div");
  projectItem.className = "dynamic-item";
  projectItem.innerHTML = `
    <div class="item-header">
      <span class="item-number">Project #${projectNumber}</span>
      <button class="btn-remove-item" type="button" title="Remove">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
      </button>
    </div>
    <div class="form-grid">
      <div class="form-group full-width"><label>Project Name *</label><input type="text" class="project-name" placeholder="E-commerce Platform"></div>
      <div class="form-group full-width"><label>Description</label><textarea class="project-description" rows="3" placeholder="Brief description of the project and your role..."></textarea></div>
      <div class="form-group"><label>Technologies Used</label><input type="text" class="project-tech" placeholder="React, Node.js, MongoDB"></div>
      <div class="form-group"><label>Project Link</label><input type="url" class="project-link" placeholder="https://github.com/..."></div>
    </div>
  `;

  projectItem.querySelectorAll("input, textarea").forEach((input) => {
    input.addEventListener("input", () => renderAllSections());
  });

  const removeBtn = projectItem.querySelector(".btn-remove-item");
  if (removeBtn) {
    removeBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      projectItem.remove();
      updateProjectRemoveButtonsVisibility();
      const container = document.querySelectorAll(
        ".form-section .dynamic-section",
      )[2];
      if (container)
        projectCounter = container.querySelectorAll(".dynamic-item").length + 1;
      renderAllSections();
    });
  }
  return projectItem;
}

function addProject() {
  const container = document.querySelectorAll(
    ".form-section .dynamic-section",
  )[2];
  if (!container) return;
  const newProject = createProjectForm(projectCounter);
  container.appendChild(newProject);
  projectCounter++;
  newProject.scrollIntoView({ behavior: "smooth", block: "center" });
  updateProjectRemoveButtonsVisibility();
  renderAllSections();
}

function initializeProjectsSection() {
  const container = document.querySelectorAll(
    ".form-section .dynamic-section",
  )[2];
  if (container && container.children.length === 0) {
    container.appendChild(createProjectForm(1));
    projectCounter = 2;
    updateProjectRemoveButtonsVisibility();
    renderAllSections();
  }
}

const addProjectBtn = document.getElementById("addProjectBtn");
if (addProjectBtn) {
  const newBtn = addProjectBtn.cloneNode(true);
  addProjectBtn.parentNode.replaceChild(newBtn, addProjectBtn);
  newBtn.addEventListener("click", (e) => {
    e.preventDefault();
    addProject();
  });
}

// INITIALIZATION
document.addEventListener("DOMContentLoaded", () => {
  initializeWorkSection();
  initializeEducationSection();
  initializeProjectsSection();
  renderAllSections();
});
