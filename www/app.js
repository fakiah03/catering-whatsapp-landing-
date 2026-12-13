import { SITE_CONFIG } from "./config.js";

const state = {
  selectedPackageId: null,
  date: "",
  pax: "",
  location: "",
};

/**
 * Bina mesej WhatsApp berdasarkan pakej, tarikh, lokasi dan jumlah pax.
 * Jika tarikh atau pax kosong, kekalkan placeholder [tarikh] dan [jumlah pax].
 * Jika lokasi diisi, masukkan lokasi secara natural dalam mesej.
 */
function buildWhatsAppMessage(pkg = null) {
  const dateText = formatDateDisplay(state.date) || "[tarikh]";
  const paxText = state.pax ? `${state.pax} pax` : "[jumlah pax]";
  const locationText = state.location.trim();

  if (pkg) {
    const template = locationText
      ? SITE_CONFIG.whatsappPackageWithLocationTemplate
      : SITE_CONFIG.whatsappPackageTemplate;
    return template
      .replace("{packageName}", pkg.name)
      .replace("{date}", dateText)
      .replace("{location}", locationText)
      .replace("{pax}", paxText);
  }

  const generalTemplate = locationText
    ? SITE_CONFIG.whatsappGeneralWithLocationMessage
    : SITE_CONFIG.whatsappGeneralMessage;
  return generalTemplate
    .replace("[tarikh]", dateText)
    .replace("{location}", locationText)
    .replace("[jumlah pax]", paxText);
}

function formatDateDisplay(isoDate) {
  if (!isoDate) return "";
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  const [year, month, day] = parts;
  return `${day}/${month}/${year}`;
}

function buildWhatsAppUrl(message) {
  const cleanPhone = String(SITE_CONFIG.whatsappNumber).replace(/\D/g, "");
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

function getSelectedPackage() {
  return (
    SITE_CONFIG.packages.find((pkg) => pkg.id === state.selectedPackageId) ||
    null
  );
}

function renderStaticContent() {
  document.title = `${SITE_CONFIG.businessName} — Demo Katering Malaysia`;

  const demoBar = document.getElementById("demo-bar");
  const demoBannerText = document.getElementById("demo-banner-text");
  if (SITE_CONFIG.isDemo && demoBannerText) {
    demoBannerText.textContent = SITE_CONFIG.demoBannerText;
  } else if (demoBar) {
    demoBar.hidden = true;
  }

  document.getElementById("brand-name").textContent = SITE_CONFIG.businessName;
  document.getElementById("brand-area").textContent = SITE_CONFIG.serviceAreaShort;
  document.getElementById("hero-area").textContent = `Katering ${SITE_CONFIG.serviceAreaShort}`;
  document.getElementById("hero-heading").textContent = SITE_CONFIG.heroHeadline;
  document.getElementById("hero-subheadline").textContent = SITE_CONFIG.heroSubheadline;

  const heroImg = document.getElementById("hero-img");
  heroImg.src = SITE_CONFIG.heroImage.src;
  heroImg.alt = SITE_CONFIG.heroImage.alt;
  heroImg.width = SITE_CONFIG.heroImage.width;
  heroImg.height = SITE_CONFIG.heroImage.height;
  document.getElementById("hero-caption").textContent = SITE_CONFIG.heroImage.caption;

  document.getElementById("footer-brand").textContent = SITE_CONFIG.businessName;
  document.getElementById("footer-area").textContent = `Kawasan servis: ${SITE_CONFIG.serviceAreaDetail}`;
  document.getElementById("footer-phone").textContent = SITE_CONFIG.whatsappDisplay;

  // Seksyen Lokasi & Google Maps
  if (SITE_CONFIG.location) {
    document.getElementById("location-label").textContent = SITE_CONFIG.location.label;
    document.getElementById("location-business-name").textContent = SITE_CONFIG.businessName;
    document.getElementById("location-address").textContent = SITE_CONFIG.location.address;
    document.getElementById("location-service-area").textContent = SITE_CONFIG.serviceAreaDetail;
    document.getElementById("location-hours").textContent = SITE_CONFIG.location.hours;
    document.getElementById("location-map-link").href = SITE_CONFIG.location.googleMapsLinkUrl;

    const mapIframe = document.getElementById("location-map-embed");
    mapIframe.src = SITE_CONFIG.location.googleMapsEmbedUrl;
    mapIframe.title = SITE_CONFIG.location.mapTitle;
  }
}

function renderPackages() {
  const grid = document.getElementById("packages-grid");
  grid.innerHTML = "";

  for (const pkg of SITE_CONFIG.packages) {
    const isSelected = state.selectedPackageId === pkg.id;
    const card = document.createElement("article");
    card.className = [
      "pkg-card",
      pkg.featured ? "pkg-card--featured" : "",
      isSelected ? "pkg-card--selected" : "",
    ]
      .filter(Boolean)
      .join(" ");
    card.dataset.packageId = pkg.id;

    const menuItemsHtml = pkg.menu.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
    const waUrl = buildWhatsAppUrl(buildWhatsAppMessage(pkg));

    card.innerHTML = `
      <div>
        <div class="pkg-card__top">
          <span class="pkg-badge ${pkg.featured ? "pkg-badge--featured" : ""}">${escapeHtml(pkg.category)}</span>
          <span class="pkg-badge pkg-badge--demo">${escapeHtml(pkg.priceNote)}</span>
        </div>
        <h3>Pakej ${escapeHtml(pkg.name)}</h3>
        <p class="pkg-card__ideal">${escapeHtml(pkg.idealFor)}</p>
      </div>

      <div class="pkg-price-box">
        <div class="pkg-price">
          RM ${escapeHtml(String(pkg.priceRm))} <small>${escapeHtml(pkg.priceUnit)}</small>
        </div>
        <span class="pkg-min">Min. ${escapeHtml(String(pkg.minPax))} pax</span>
      </div>

      <div>
        <p class="pkg-menu-title">Menu Ringkas Contoh</p>
        <ul class="pkg-menu">${menuItemsHtml}</ul>
      </div>

      <div class="pkg-card__actions">
        <button
          type="button"
          class="btn ${isSelected ? "btn--selected" : "btn--outline-accent"}"
          data-select-pkg="${escapeHtml(pkg.id)}"
          aria-pressed="${isSelected ? "true" : "false"}"
        >
          ${isSelected ? "✓ Pakej Dipilih" : "Pilih Pakej Ini"}
        </button>
        <a
          class="btn btn--wa"
          href="${waUrl}"
          target="_blank"
          rel="noopener noreferrer"
          data-wa-pkg="${escapeHtml(pkg.id)}"
        >
          Tanya Pakej di WhatsApp
        </a>
      </div>
    `;

    grid.appendChild(card);
  }
}

function renderGallery() {
  const grid = document.getElementById("gallery-grid");
  grid.innerHTML = "";

  for (const item of SITE_CONFIG.gallery) {
    const figure = document.createElement("figure");
    figure.className = "gallery-card";
    figure.innerHTML = `
      <img
        src="${escapeHtml(item.src)}"
        alt="${escapeHtml(item.alt)}"
        width="${item.width}"
        height="${item.height}"
        loading="lazy"
        decoding="async"
      >
      <figcaption>
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.description)}</p>
      </figcaption>
    `;
    grid.appendChild(figure);
  }
}

function renderFaqs() {
  const list = document.getElementById("faq-list");
  list.innerHTML = "";

  SITE_CONFIG.faqs.forEach((faq, index) => {
    const details = document.createElement("details");
    if (index === 0) details.open = true;

    const answerText = faq.answer.replace(
      "{serviceAreaDetail}",
      SITE_CONFIG.serviceAreaDetail
    );

    details.innerHTML = `
      <summary>${escapeHtml(faq.question)}</summary>
      <div class="accordion__body">
        <p>${escapeHtml(answerText)}</p>
      </div>
    `;
    list.appendChild(details);
  });
}

function syncWhatsAppLinks() {
  const selectedPkg = getSelectedPackage();
  const activeMessage = buildWhatsAppMessage(selectedPkg);
  const activeUrl = buildWhatsAppUrl(activeMessage);

  // Kemas kini butang Hero (guna pakej dipilih jika ada, atau mesej umum)
  const heroWaBtn = document.getElementById("hero-wa-btn");
  heroWaBtn.href = activeUrl;

  // Kemas kini bar WhatsApp bawah skrin
  const stickyLabel = document.querySelector(".sticky-wa__label");
  const stickyPkgName = document.getElementById("sticky-pkg-name");
  const stickyWaBtn = document.getElementById("sticky-wa-btn");
  const stickyWaCta = document.getElementById("sticky-wa-cta");

  if (selectedPkg) {
    stickyLabel.textContent = `Dipilih • RM ${selectedPkg.priceRm}/pax (contoh)`;
    stickyPkgName.textContent = `Pakej ${selectedPkg.name}`;
    stickyWaCta.textContent = "WhatsApp";
  } else {
    stickyLabel.textContent = "Tanya kekosongan tarikh";
    stickyPkgName.textContent = "Belum pilih pakej";
    stickyWaCta.textContent = "Semak Tarikh";
  }
  stickyWaBtn.href = activeUrl;

  // Kemas kini pratonton mesej WhatsApp
  const previewText = document.getElementById("wa-preview-text");
  previewText.textContent = activeMessage;

  // Kemas kini pautan WhatsApp pada setiap kad pakej
  document.querySelectorAll("[data-wa-pkg]").forEach((anchor) => {
    const pkg = SITE_CONFIG.packages.find((p) => p.id === anchor.dataset.waPkg);
    if (pkg) {
      anchor.href = buildWhatsAppUrl(buildWhatsAppMessage(pkg));
    }
  });
}

function selectPackage(pkgId) {
  state.selectedPackageId = pkgId;
  renderPackages();
  syncWhatsAppLinks();
}

function bindEvents() {
  const packagesGrid = document.getElementById("packages-grid");
  packagesGrid.addEventListener("click", (event) => {
    const selectBtn = event.target.closest("[data-select-pkg]");
    if (selectBtn) {
      selectPackage(selectBtn.dataset.selectPkg);
      return;
    }

    const waLink = event.target.closest("[data-wa-pkg]");
    if (waLink) {
      // Turut tandakan pakej sebagai dipilih apabila pelanggan klik butang WhatsApp kad
      state.selectedPackageId = waLink.dataset.waPkg;
      syncWhatsAppLinks();
    }
  });

  const dateInput = document.getElementById("input-date");
  const paxInput = document.getElementById("input-pax");
  const locationInput = document.getElementById("input-location");

  dateInput.addEventListener("input", (event) => {
    state.date = event.target.value;
    syncWhatsAppLinks();
  });

  paxInput.addEventListener("input", (event) => {
    state.pax = event.target.value.trim();
    syncWhatsAppLinks();
  });

  locationInput.addEventListener("input", (event) => {
    state.location = event.target.value;
    syncWhatsAppLinks();
  });
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function init() {
  renderStaticContent();
  renderPackages();
  renderGallery();
  renderFaqs();
  bindEvents();
  syncWhatsAppLinks();
}

init();
