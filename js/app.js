// navbar 
const siteHeader = document.querySelector(".site-header");
let lastScrollY = window.scrollY;

window.addEventListener("scroll", () => {
    const currentScrollY = window.scrollY;

    if(!siteHeader) return;  // hata kontrolü

    if (currentScrollY < 100) {
        siteHeader.classList.remove("header-hidden");
        lastScrollY = currentScrollY;
        return;
    }

    if (currentScrollY > lastScrollY) {
        // aşağı kaydırılıyor
        siteHeader.classList.add("header-hidden");
    } else {
        // yukarı kaydırılıyor
        siteHeader.classList.remove("header-hidden");
    }

    lastScrollY = currentScrollY;
});

const heroSection = document.querySelector(".hero-section");
const heroVideo = document.querySelector(".hero-video");

window.addEventListener("scroll", () => {
  if (!heroSection || !heroVideo) return;

  const heroTop = heroSection.offsetTop;
  const heroHeight = heroSection.offsetHeight;
  const scrollY = window.scrollY;

  const isHeroVisible =
    scrollY >= heroTop && scrollY <= heroTop + heroHeight;

  if (isHeroVisible) {
    const moveAmount = (scrollY - heroTop) * 0.15;
    heroVideo.style.transform = `translateY(${moveAmount}px)`;
  }
});

const chatBox = document.querySelector("#chatBox");
const chatBtn = document.querySelector("#chatBtn");
const chatClose = document.querySelector("#chatClose");

if (chatBox && chatBtn && chatClose) {
  chatBtn.addEventListener("click", () => {
    chatBox.classList.add("active");
    chatBtn.classList.add("hidden");
  });

  chatClose.addEventListener("click", () => {
    chatBox.classList.remove("active");
    chatBtn.classList.remove("hidden");
  });
}

// SSS sayfası
const faqTabs = document.querySelectorAll(".faq-tab");
const faqPanels = document.querySelectorAll(".faq-panel");
const faqQuestions = document.querySelectorAll(".faq-question");

if (faqTabs.length > 0 && faqPanels.length > 0) {
  faqTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const selectedTab = tab.dataset.tab;

      // Önce bütün tab'lardan active classını kaldır
      faqTabs.forEach((item) => {
        item.classList.remove("active");
      });

      // Tıklanan tab'a active classını ekle
      tab.classList.add("active");

      // Önce bütün panelleri gizle
      faqPanels.forEach((panel) => {
        panel.classList.remove("active");
      });

      // Tıklanan tab'a ait paneli bul
      const selectedPanel = document.querySelector(`#${selectedTab}`);

      // Bulunan paneli göster
      if (selectedPanel) {
        selectedPanel.classList.add("active");
      }
    });
  });
}

if (faqQuestions.length > 0) {
  faqQuestions.forEach((question) => {
    question.addEventListener("click", () => {
      const clickedItem = question.closest(".faq-item");
      const currentPanel = question.closest(".faq-panel");

      if (!clickedItem || !currentPanel) return;

      const faqItems = currentPanel.querySelectorAll(".faq-item");

      faqItems.forEach((item) => {
        if (item !== clickedItem) {
          item.classList.remove("active");
        }
      });

      clickedItem.classList.toggle("active");
    });
  });
}