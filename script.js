"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "メニューを開く" : "メニューを閉じる");
    siteNav.classList.toggle("is-open", !isOpen);
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "メニューを開く");
      siteNav.classList.remove("is-open");
    });
  });
}

document.querySelectorAll(".faq-question").forEach((button) => {
  button.addEventListener("click", () => {
    const isExpanded = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!isExpanded));
    button.closest(".faq-item").querySelector(".faq-answer").hidden = isExpanded;
  });
});

const demoButton = document.querySelector(".form-submit");
const formFeedback = document.querySelector(".form-feedback");
const planSelect = document.querySelector("#plan");
document.querySelectorAll(".plan-cta").forEach((link) => {
  link.addEventListener("click", () => {
    if (planSelect) planSelect.value = link.dataset.plan || "";
  });
});

if (demoButton && formFeedback) {
  demoButton.addEventListener("click", () => {
    formFeedback.textContent = "このフォームはデモのため送信できません。";
  });
}
