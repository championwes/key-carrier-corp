/* ===================================================================
   Key Carrier Corp — script.js
   =================================================================== */

// ---- Contact details (EDIT THESE) ----------------------------------
// Where quote-form submissions are sent and what shows in the contact list.
const CONTACT = {
  email: "",   // e.g. "dispatch@keycarriercorp.com"
  phone: "",   // e.g. "+1 (612) 555-0142"  (digits-only auto-derived for tel:)
};
// --------------------------------------------------------------------

document.addEventListener("DOMContentLoaded", () => {
  // Footer year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Wire contact info from the CONTACT object
  if (CONTACT.email) {
    document.querySelectorAll("[data-email]").forEach((el) => {
      el.textContent = CONTACT.email;
      el.setAttribute("href", "mailto:" + CONTACT.email);
    });
  }
  if (CONTACT.phone) {
    const tel = CONTACT.phone.replace(/[^\d+]/g, "");
    document.querySelectorAll("[data-phone]").forEach((el) => {
      el.textContent = CONTACT.phone;
      el.setAttribute("href", "tel:" + tel);
    });
  }

  // Mobile nav toggle
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    links.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      })
    );
  }

  // Quote form -> mailto
  const form = document.getElementById("quoteForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const f = (id) => (document.getElementById(id)?.value || "").trim();
      const subject = `Freight Quote Request — ${f("name")}${f("company") ? " (" + f("company") + ")" : ""}`;
      const body = [
        `Name: ${f("name")}`,
        `Company: ${f("company") || "—"}`,
        `Email: ${f("email")}`,
        `Phone: ${f("phone") || "—"}`,
        ``,
        `Freight type: ${f("freight")}`,
        `Pickup: ${f("origin") || "—"}`,
        `Delivery: ${f("destination") || "—"}`,
        ``,
        `Shipment details:`,
        `${f("message") || "—"}`,
      ].join("\n");

      const to = CONTACT.email || "";
      const href =
        `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = href;
    });
  }
});
