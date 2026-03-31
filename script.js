(() => {
  const burger = document.getElementById("burger");
  const menu = document.getElementById("menu");

  if (burger && menu) {
    burger.addEventListener("click", () => {
      const open = burger.getAttribute("aria-expanded") === "true";
      burger.setAttribute("aria-expanded", String(!open));
      document.body.classList.toggle("menu-open", !open);
    });

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        document.body.classList.remove("menu-open");
        burger.setAttribute("aria-expanded", "false");
      });
    });
  }

  const current = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".menu a[data-nav]").forEach((item) => {
    const target = item.getAttribute("data-nav");
    if (target === current) {
      item.classList.add("is-active");
    }
  });

  const reveals = document.querySelectorAll(".reveal");
  if (reveals.length > 0 && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    reveals.forEach((block) => observer.observe(block));
  } else {
    reveals.forEach((block) => block.classList.add("is-visible"));
  }

  const type = document.getElementById("type");
  const area = document.getElementById("area");
  const install = document.getElementById("install");
  const sill = document.getElementById("sill");
  const price = document.getElementById("price");
  const areaValue = document.getElementById("areaValue");

  const formatter = new Intl.NumberFormat("ru-RU");

  const updatePrice = () => {
    if (!(type && area && install && sill && price && areaValue)) {
      return;
    }

    const base = Number(type.value);
    const meters = Number(area.value);
    let total = base * meters;

    if (install.checked) {
      total += 9800;
    }
    if (sill.checked) {
      total += 3900;
    }
    if (meters > 20) {
      total *= 0.97;
    }

    areaValue.textContent = String(meters);
    price.textContent = `${formatter.format(Math.round(total))} ₽`;
  };

  [type, area, install, sill].forEach((field) => {
    if (field) {
      field.addEventListener("input", updatePrice);
      field.addEventListener("change", updatePrice);
    }
  });
  updatePrice();

  const leadForm = document.getElementById("leadForm");
  const formSuccess = document.getElementById("formSuccess");

  if (leadForm) {
    leadForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (formSuccess) {
        formSuccess.hidden = false;
      }
      leadForm.reset();
    });
  }
})();
