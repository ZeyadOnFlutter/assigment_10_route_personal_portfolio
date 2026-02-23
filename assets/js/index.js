// ^ Write your JavaScript code here

var themeToggleBtn = document.getElementById("theme-toggle-button");
var htmlElement = document.documentElement;
var navbarLinks = document.querySelector(".nav-links");
var sections = document.querySelectorAll("section[id]");
var portfolioFilters = document.getElementById("portfolio-filters");
var portfolioGrid = document.getElementById("portfolio-grid");
var scrollToTopBtn = document.getElementById("scroll-to-top");
var carousel = document.getElementById("testimonials-carousel");
var nextBtn = document.getElementById("next-testimonial");
var prevBtn = document.getElementById("prev-testimonial");
var carouselIndicators = document.querySelectorAll(".carousel-indicator");
var settingsSidebar = document.getElementById("settings-sidebar");
var settingsToggle = document.getElementById("settings-toggle");
var fontOptions = document.querySelectorAll(".font-option");
var grid = document.getElementById("theme-colors-grid");
var closeSettings = document.getElementById("close-settings");
const themes = [
  {
    name: "Purple Blue",
    primary: "#6366f1",
    secondary: "#8b5cf6",
    accent: "#a855f7",
    index: 0,
  },
  {
    name: "Pink Orange",
    primary: "#ec4899",
    secondary: "#f97316",
    accent: "#fb923c",
    index: 1,
  },
  {
    name: "Green Emerald",
    primary: "#10b981",
    secondary: "#059669",
    accent: "#34d399",
    index: 2,
  },
  {
    name: "Blue Cyan",
    primary: "#3b82f6",
    secondary: "#06b6d4",
    accent: "#22d3ee",
    index: 3,
  },
  {
    name: "Red Rose",
    primary: "#ef4444",
    secondary: "#f43f5e",
    accent: "#fb7185",
    index: 4,
  },
  {
    name: "Amber Orange",
    primary: "#f59e0b",
    secondary: "#ea580c",
    accent: "#fbbf24",
    index: 5,
  },
];

toggleTheme();
toggleActiveNavbarLink();
filterPortfolioWorkItems();
scrollToTop();
carouselFunctionality();
toggleSidebar();
toggleFont();
toggleColors();
resetSettings();
closeSettingsSidebar();

function toggleTheme() {
  if (localStorage.getItem("theme") === "light") {
    htmlElement.classList.remove("dark");
  } else {
    htmlElement.classList.add("dark");
  }

  themeToggleBtn.addEventListener("click", () => {
    htmlElement.classList.toggle("dark");
    localStorage.setItem("theme", htmlElement.classList.contains("dark") ? "dark" : "light");
  });
}

function toggleActiveNavbarLink() {
  const updateActiveLink = () => {
    sections.forEach((sections) => {
      var sectionPosition = sections.offsetTop - 100;
      var windowVerticalPosition = window.scrollY;
      if (windowVerticalPosition >= sectionPosition) {
        var sectionId = sections.getAttribute("id");
        navbarLinks.querySelectorAll("a").forEach((navbarLinks) => {
          navbarLinks.classList.remove("active");
          if (navbarLinks.getAttribute("href") == `#${sectionId}`) {
            navbarLinks.classList.add("active");
          }
        });
      }
    });
  };

  updateActiveLink();
  window.addEventListener("scroll", updateActiveLink);
}

function filterPortfolioWorkItems() {
  portfolioFilters.querySelectorAll("button").forEach((buttons) => {
    buttons.addEventListener("click", (eventInfo) => {
      var buttonFilter = eventInfo.target.getAttribute("data-filter");
      console.log(buttonFilter);
      portfolioFilters.querySelectorAll("button").forEach((buttons) => {
        buttons.classList.remove(
          "active",
          "bg-linear-to-r",
          "from-primary",
          "to-secondary",
          "text-white",
          "shadow-lg",
          "shadow-primary/50",
        );
        buttons.classList.add(
          "bg-white",
          "dark:bg-slate-800",
          "text-slate-600",
          "dark:text-slate-300",
          "border",
          "border-slate-300",
          "dark:border-slate-700",
        );
      });
      eventInfo.target.classList.remove(
        "bg-white",
        "dark:bg-slate-800",
        "text-slate-600",
        "dark:text-slate-300",
        "border",
        "border-slate-300",
        "dark:border-slate-700",
      );
      eventInfo.target.classList.add(
        "active",
        "bg-linear-to-r",
        "from-primary",
        "to-secondary",
        "text-white",
        "shadow-lg",
        "shadow-primary/50",
      );
      portfolioGrid.querySelectorAll(".portfolio-item").forEach((portfolioItems) => {
        var portfolioCategory = portfolioItems.getAttribute("data-category");
        if (portfolioCategory == buttonFilter || buttonFilter == "all") {
          portfolioItems.style.cssText =
            "transition: opacity 0.3s, transform 0.3s; opacity: 1; transform: scale(1); display: block;";
        } else {
          portfolioItems.style.cssText =
            "transition: opacity 0.3s, transform 0.3s; opacity: 0; transform: scale(0.8); display: none;";
        }
      });
    });
  });
}

function scrollToTop() {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      scrollToTopBtn.classList.remove("opacity-0", "invisible");
      scrollToTopBtn.classList.add("opacity-1", "visible");
    } else {
      scrollToTopBtn.classList.remove("opacity-1", "visible");
      scrollToTopBtn.classList.add("opacity-0", "invisible");
    }
  });
  scrollToTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

function carouselFunctionality() {
  carousel.style.transform = "translateX(0%)";
  var carouselPosition = 0;
  var carouselIndex = 0;
  updateCarouselIndicators(carouselPosition, carouselIndex);
  nextBtn.addEventListener("click", () => {
    if (carouselPosition >= 0 && carouselPosition < 99.9999) {
      carouselPosition += 33.3333;
      carousel.style.transform = `translateX(${carouselPosition}%)`;
    } else {
      carouselPosition = 0;
      carousel.style.transform = `translateX(${carouselPosition}%)`;
    }
    updateCarouselIndicators(carouselPosition, carouselIndex);
  });
  prevBtn.addEventListener("click", () => {
    if (carouselPosition > 0 && carouselPosition <= 99.9999) {
      carouselPosition -= 33.3333;
      carousel.style.transform = `translateX(${carouselPosition}%)`;
    } else {
      carouselPosition = 99.9999;
      carousel.style.transform = `translateX(${carouselPosition}%)`;
    }
    updateCarouselIndicators(carouselPosition, carouselIndex);
  });
}

function updateCarouselIndicators(position, carouselIndex) {
  if (position <= 0) {
    carouselIndex = 0;
  } else if (position <= 33.3333) {
    carouselIndex = 1;
  } else if (position <= 66.6666) {
    carouselIndex = 2;
  } else {
    carouselIndex = 3;
  }
  carouselIndicators.forEach((indicator, index) => {
    if (index === carouselIndex) {
      indicator.classList.add("active", "bg-accent", "scale-125");
      indicator.classList.remove("bg-slate-400", "dark:bg-slate-600");
    } else {
      indicator.classList.remove("active", "bg-accent", "scale-125");
      indicator.classList.add("bg-slate-400", "dark:bg-slate-600");
    }
  });
}

function toggleSidebar() {
  settingsToggle.addEventListener("click", () => {
    if (settingsSidebar.classList.contains("translate-x-full")) {
      settingsToggle.style.right = "20rem";
      settingsSidebar.classList.remove("translate-x-full");
      settingsSidebar.setAttribute("aria-hidden", "false");
    } else {
      settingsSidebar.classList.add("translate-x-full");
      settingsToggle.style.right = "0";
      settingsSidebar.setAttribute("aria-hidden", "true");
    }
  });
}
function toggleFont() {
  var defaultFont = "font-tajawal";
  document.body.classList.remove("font-alexandria", "font-tajawal", "font-cairo");
  document.body.classList.add(defaultFont);

  fontOptions.forEach((option) => {
    if (option.getAttribute("data-font") === "tajawal") {
      option.classList.add("active", "border-primary", "bg-slate-50", "dark:bg-slate-800");
      option.classList.remove("border-slate-200", "dark:border-slate-700");
    }
  });

  fontOptions.forEach((option) => {
    option.addEventListener("click", (eventInfo) => {
      const clickedButton = eventInfo.currentTarget;
      fontOptions.forEach((option) => {
        option.classList.remove("active", "border-primary", "bg-slate-50", "dark:bg-slate-800");
        option.classList.add("border-slate-200", "dark:border-slate-700");
      });
      clickedButton.classList.add("active", "border-primary", "bg-slate-50", "dark:bg-slate-800");
      clickedButton.classList.remove("border-slate-200", "dark:border-slate-700");
      document.body.classList.remove("font-alexandria", "font-tajawal", "font-cairo");
      document.body.classList.add(`font-${clickedButton.getAttribute("data-font")}`);
    });
  });
}

function resetSettings() {
  const resetBtn = document.getElementById("reset-settings");
  resetBtn.addEventListener("click", () => {
    localStorage.removeItem("themeColors");
    htmlElement.style.setProperty("--color-primary", themes[0].primary);
    htmlElement.style.setProperty("--color-secondary", themes[0].secondary);
    htmlElement.style.setProperty("--color-accent", themes[0].accent);
    grid.querySelectorAll("button").forEach((btn, index) => {
      btn.classList.remove(
        "ring-2",
        "ring-primary",
        "ring-offset-2",
        "ring-offset-white",
        "dark:ring-offset-slate-900",
      );
      if (index === 0) {
        btn.classList.add(
          "ring-2",
          "ring-primary",
          "ring-offset-2",
          "ring-offset-white",
          "dark:ring-offset-slate-900",
        );
      }
    });
    document.body.classList.remove("font-alexandria", "font-tajawal", "font-cairo");
    document.body.classList.add("font-tajawal");
    fontOptions.forEach((option) => {
      option.classList.remove("active", "border-primary", "bg-slate-50", "dark:bg-slate-800");
      option.classList.add("border-slate-200", "dark:border-slate-700");
      if (option.getAttribute("data-font") === "tajawal") {
        option.classList.add("active", "border-primary", "bg-slate-50", "dark:bg-slate-800");
        option.classList.remove("border-slate-200", "dark:border-slate-700");
      }
    });
    settingsSidebar.classList.add("translate-x-full");
    settingsToggle.style.right = "0";
    settingsSidebar.setAttribute("aria-hidden", "true");
  });
}

function toggleColors() {
  const savedTheme = localStorage.getItem("themeColors")
    ? JSON.parse(localStorage.getItem("themeColors"))
    : null;

  if (savedTheme) {
    htmlElement.style.setProperty("--color-primary", savedTheme.primary);
    htmlElement.style.setProperty("--color-secondary", savedTheme.secondary);
    htmlElement.style.setProperty("--color-accent", savedTheme.accent);
  }

  themes.forEach((theme, index) => {
    const button = document.createElement("button");
    button.className =
      "w-12 h-12 rounded-full cursor-pointer transition-transform hover:scale-110 border-2 border-slate-200 dark:border-slate-700 hover:border-primary shadow-sm";
    button.title = theme.name;
    button.dataset.primary = theme.primary;
    button.dataset.secondary = theme.secondary;
    button.style.background = `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`;

    if (savedTheme && index === savedTheme.index) {
      button.classList.add(
        "ring-2",
        "ring-primary",
        "ring-offset-2",
        "ring-offset-white",
        "dark:ring-offset-slate-900",
      );
    } else if (!savedTheme && index === 0) {
      button.classList.add(
        "ring-2",
        "ring-primary",
        "ring-offset-2",
        "ring-offset-white",
        "dark:ring-offset-slate-900",
      );
    }

    button.addEventListener("click", (eventInfo) => {
      htmlElement.style.setProperty("--color-primary", theme.primary);
      htmlElement.style.setProperty("--color-secondary", theme.secondary);
      htmlElement.style.setProperty("--color-accent", theme.accent);
      grid.querySelectorAll("button").forEach((buttons) => {
        buttons.classList.remove(
          "ring-2",
          "ring-primary",
          "ring-offset-2",
          "ring-offset-white",
          "dark:ring-offset-slate-900,",
        );
      });
      eventInfo.currentTarget.classList.add(
        "ring-2",
        "ring-primary",
        "ring-offset-2",
        "ring-offset-white",
        "dark:ring-offset-slate-900",
      );

      theme.index = index;
      localStorage.setItem("themeColors", JSON.stringify(theme));
    });

    grid.appendChild(button);
  });
}
function closeSettingsSidebar() {
  document.addEventListener("click", (e) => {
    if (!settingsSidebar.contains(e.target) && !settingsToggle.contains(e.target) && !settingsSidebar.classList.contains("translate-x-full")) {
      settingsSidebar.classList.add("translate-x-full");
      settingsToggle.style.right = "0";
      settingsSidebar.setAttribute("aria-hidden", "true");
    }
  });
  closeSettings.addEventListener("click", () => {
    settingsSidebar.classList.add("translate-x-full");
    settingsToggle.style.right = "0";
    settingsSidebar.setAttribute("aria-hidden", "true");
  });
}
