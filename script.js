(() => {
  document.documentElement.classList.add("js");
  const config = window.EBOOK_CONFIG || {};
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  const purchaseButton = document.querySelector("#purchase-button");
  const dialog = document.querySelector("#checkout-dialog");

  const cleanWebUrl = (value) => {
    const raw = typeof value === "string" ? value.trim() : "";
    if (!raw) return "";
    try {
      const parsed = new URL(raw, window.location.href);
      if (parsed.protocol === "https:") return parsed.href;
      if (parsed.protocol === "http:" && ["localhost", "127.0.0.1"].includes(parsed.hostname)) return parsed.href;
      return "";
    } catch {
      return "";
    }
  };

  const formatPrice = (value) => {
    if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) return "";
    return new Intl.NumberFormat("pl-PL", { style: "currency", currency: "PLN" }).format(value);
  };

  const price = formatPrice(config.pricePLN);
  const checkoutUrl = cleanWebUrl(config.checkoutUrl);
  const delivery = typeof config.deliveryDescription === "string" ? config.deliveryDescription.trim() : "";
  const sellerName = typeof config.sellerName === "string" ? config.sellerName.trim() : "";
  const sellerEmail = typeof config.sellerEmail === "string" ? config.sellerEmail.trim() : "";
  const legalKeys = ["termsUrl", "privacyUrl", "consumerRightsUrl"];
  let legalReady = true;

  legalKeys.forEach((key) => {
    const link = document.querySelector(`[data-legal-link="${key}"]`);
    const url = cleanWebUrl(config[key]);
    if (url) {
      link.href = url;
      link.textContent = key === "termsUrl" ? "Regulamin" : key === "privacyUrl" ? "Polityka prywatności" : "Prawa konsumenta";
      link.removeAttribute("aria-disabled");
      link.removeAttribute("tabindex");
    } else {
      legalReady = false;
      link.addEventListener("click", (event) => event.preventDefault());
    }
  });

  const orderReady = Boolean(price && checkoutUrl && delivery && sellerName && sellerEmail && legalReady);

  document.querySelector("#product-price").textContent = price || "Do uzupełnienia";
  document.querySelector("#delivery-note").textContent = delivery
    ? `Dostawa: ${delivery}`
    : "Dostawa: skonfiguruj sposób wysyłki pliku w platformie sprzedażowej.";
  document.querySelector("#checkout-state").textContent = orderReady
    ? "Dane oferty i link do płatności zostały skonfigurowane. Sprawdź je przed uruchomieniem sprzedaży."
    : "Wersja demonstracyjna — płatność nie jest jeszcze podłączona.";
  document.querySelector("#seller-name").textContent = sellerName || "Dane sprzedawcy: do uzupełnienia";
  const emailTarget = document.querySelector("#seller-email");
  if (sellerEmail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sellerEmail)) {
    const link = document.createElement("a");
    link.href = `mailto:${sellerEmail}`;
    link.textContent = sellerEmail;
    emailTarget.replaceChildren(document.createTextNode("Kontakt: "), link);
  }
  document.querySelector("#current-year").textContent = new Date().getFullYear();

  menuToggle?.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    menuToggle.setAttribute("aria-label", expanded ? "Otwórz menu" : "Zamknij menu");
    nav?.classList.toggle("is-open", !expanded);
  });

  nav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle?.setAttribute("aria-expanded", "false");
      menuToggle?.setAttribute("aria-label", "Otwórz menu");
      nav.classList.remove("is-open");
    });
  });

  purchaseButton?.addEventListener("click", () => {
    if (orderReady) {
      window.location.assign(checkoutUrl);
      return;
    }
    if (typeof dialog?.showModal === "function") dialog.showModal();
  });

  const revealItems = document.querySelectorAll(".reveal");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  }
})();
