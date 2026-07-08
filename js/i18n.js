/**
 * Karawane – shared translation engine (DE default / EN)
 * Loaded on every page before the page-specific script.
 * Any element with [data-i18n="key"] gets its innerHTML swapped.
 * Persists the chosen language in localStorage under "karawane_lang".
 */
(function () {
  const DICT = {
    // Navigation
    nav_home:   { de: "Startseite",      en: "Home" },
    nav_hajj:   { de: "Hajj &amp; Umrah", en: "Hajj &amp; Umrah" },
    nav_medical:{ de: "Gesundheitsreisen", en: "Medical Tourism" },
    nav_about:  { de: "Über uns",        en: "About Us" },
    nav_contact:{ de: "Kontakt",         en: "Contact" },
    nav_login:  { de: "Anmelden",        en: "Log In" },
    nav_cta:    { de: "Jetzt buchen",    en: "Book Now" },

    // Hero
    hero_eyebrow:{ de: "Reisevermittlung seit dem Herzen Europas", en: "Travel agency at the heart of Europe" },
    hero_title: { de: "Ihre Reise zu den heiligen Stätten beginnt mit Vertrauen", en: "Your journey to the holy sites begins with trust" },
    hero_sub:   { de: "Hajj- und Umrah-Reisen aus Deutschland nach Saudi-Arabien sowie medizinische Reisen nach Ägypten – persönlich betreut, von A bis Z organisiert.", en: "Hajj and Umrah journeys from Germany to Saudi Arabia, plus medical trips to Egypt – personally guided and organised from A to Z." },
    hero_cta1:  { de: "Umrah-Pakete entdecken", en: "Explore Umrah packages" },
    hero_cta2:  { de: "Gesundheitsreisen ansehen", en: "View medical trips" },

    // Trust bar
    trust_1_t: { de: "Lizenzierte Vermittlung", en: "Licensed agency" },
    trust_1_d: { de: "Geprüfte Partneragenturen vor Ort", en: "Vetted partner agencies on the ground" },
    trust_2_t: { de: "Sichere Zahlung", en: "Secure payment" },
    trust_2_d: { de: "Verschlüsselt nach europäischem Standard", en: "Encrypted to European standards" },
    trust_3_t: { de: "Persönliche Betreuung", en: "Personal support" },
    trust_3_d: { de: "Deutschsprachiger Ansprechpartner", en: "German-speaking contact person" },
    trust_4_t: { de: "Rundum begleitet", en: "Supported throughout" },
    trust_4_d: { de: "Von der Buchung bis zur Rückkehr", en: "From booking to your return home" },

    // Services
    services_eyebrow: { de: "Unsere Reisearten", en: "Our travel types" },
    services_title: { de: "Zwei Wege, die Reise Ihres Lebens zu beginnen", en: "Two ways to begin the journey of a lifetime" },
    svc_1_eyebrow: { de: "Spirituelle Reise", en: "Spiritual journey" },
    svc_1_title: { de: "Hajj &amp; Umrah", en: "Hajj &amp; Umrah" },
    svc_1_desc: { de: "Komplett organisierte Pilgerreisen nach Mekka und Medina – Flug, Unterkunft, Visum und Betreuung inklusive.", en: "Fully organised pilgrimages to Makkah and Madinah – flight, accommodation, visa and support included." },
    svc_1_link: { de: "Pakete ansehen →", en: "View packages →" },
    svc_2_eyebrow: { de: "Gesundheit &amp; Erholung", en: "Health &amp; recovery" },
    svc_2_title: { de: "Gesundheitsreisen Ägypten", en: "Medical trips to Egypt" },
    svc_2_desc: { de: "Zahnbehandlung, Augenheilkunde und Kurprogramme mit geprüften Kliniken – kombiniert mit Erholung am Nil.", en: "Dental care, ophthalmology and wellness programmes with vetted clinics – combined with rest on the Nile." },
    svc_2_link: { de: "Angebote ansehen →", en: "View offers →" },

    // Why
    why_eyebrow: { de: "Warum Karawane", en: "Why Karawane" },
    why_title: { de: "Wir kennen den Weg – <br class=\"hidden md:block\">damit Sie sich auf die Reise konzentrieren können", en: "We know the way – <br class=\"hidden md:block\">so you can focus on the journey" },
    why_desc: { de: "Karawane wurde gegründet, um Muslimen und Reisenden in Europa den Zugang zu einer sicheren, transparenten und persönlich betreuten Reiseorganisation zu ermöglichen – ganz gleich, ob spirituell oder gesundheitlich motiviert.", en: "Karawane was founded to give Muslims and travellers in Europe access to safe, transparent, personally guided trip planning – whether the motivation is spiritual or medical." },
    why_1_t: { de: "Alles aus einer Hand", en: "Everything in one place" },
    why_1_d: { de: "Flug, Visum, Unterkunft und Transport – ein Ansprechpartner für die gesamte Reise.", en: "Flight, visa, accommodation and transport – one contact for the entire trip." },
    why_2_t: { de: "Transparente Preise", en: "Transparent pricing" },
    why_2_d: { de: "Keine versteckten Kosten – jede Leistung ist klar aufgeschlüsselt.", en: "No hidden costs – every service is clearly itemised." },
    why_3_t: { de: "Vor-Ort-Betreuung", en: "On-site support" },
    why_3_d: { de: "Reiseleiter begleiten Ihre Gruppe während der gesamten Reise.", en: "Trip supervisors accompany your group throughout the journey." },
    why_4_t: { de: "Digitale Verwaltung", en: "Digital account" },
    why_4_d: { de: "Dokumente, Termine und Buchungen jederzeit in Ihrem persönlichen Konto.", en: "Documents, dates and bookings, always available in your personal account." },

    // Packages
    pkg_eyebrow: { de: "Beliebte Reisen", en: "Popular trips" },
    pkg_title: { de: "Aktuelle Pakete", en: "Current packages" },
    pkg_all: { de: "Alle Pakete ansehen →", en: "View all packages →" },
    pkg_1_tag: { de: "Umrah · Economy", en: "Umrah · Economy" },
    pkg_1_title: { de: "10 Tage Mekka &amp; Medina", en: "10 days Makkah &amp; Madinah" },
    pkg_1_desc: { de: "3-Sterne Hotels in Laufnähe zum Haram, Direktflug ab Frankfurt.", en: "3-star hotels within walking distance of the Haram, direct flight from Frankfurt." },
    pkg_2_tag: { de: "Umrah · Premium", en: "Umrah · Premium" },
    pkg_2_title: { de: "14 Tage Deluxe Umrah", en: "14 days deluxe Umrah" },
    pkg_2_desc: { de: "5-Sterne Hotels mit Haram-Blick, privater Transport &amp; Reiseleitung.", en: "5-star hotels with Haram view, private transport &amp; trip supervisor." },
    pkg_3_tag: { de: "Gesundheitsreise", en: "Medical trip" },
    pkg_3_title: { de: "Zahnbehandlung &amp; Erholung", en: "Dental care &amp; recovery" },
    pkg_3_desc: { de: "7 Tage Kairo inkl. Klinikbetreuung und Nilkreuzfahrt-Option.", en: "7 days in Cairo incl. clinic support and optional Nile cruise." },
    pkg_details: { de: "Details →", en: "Details →" },

    // Testimonials
    test_eyebrow: { de: "Erfahrungsberichte", en: "Testimonials" },
    test_title: { de: "Was unsere Reisenden sagen", en: "What our travellers say" },
    test_1_text: { de: "„Von der ersten Anfrage bis zur Rückkehr wurden wir bestens betreut. Die Organisation war reibungslos und der Reiseleiter immer erreichbar.“", en: "“From the first inquiry to our return, we were looked after perfectly. The organisation was seamless and the trip supervisor always reachable.”" },
    test_1_name: { de: "Amina K., Berlin", en: "Amina K., Berlin" },
    test_2_text: { de: "„Meine Zahnbehandlung in Kairo war professionell und deutlich günstiger. Der Klinikkontakt lief komplett über Karawane.“", en: "“My dental treatment in Cairo was professional and noticeably cheaper. The clinic contact was handled entirely by Karawane.”" },
    test_2_name: { de: "Markus S., München", en: "Markus S., Munich" },
    test_3_text: { de: "„Endlich ein Anbieter, der auf Deutsch alles erklärt und die Dokumente digital verwaltet. Sehr empfehlenswert.“", en: "“Finally a provider that explains everything in German and manages documents digitally. Highly recommended.”" },
    test_3_name: { de: "Fatima R., Köln", en: "Fatima R., Cologne" },

    // CTA banner
    cta_eyebrow: { de: "Bereit für Ihre Reise?", en: "Ready for your trip?" },
    cta_title: { de: "Lassen Sie uns gemeinsam Ihre nächste Reise planen", en: "Let's plan your next journey together" },
    cta_btn: { de: "Kostenlos beraten lassen", en: "Get free advice" },

    // Footer
    foot_desc: { de: "Reisevermittlung für Hajj, Umrah und Gesundheitsreisen – organisiert aus Europa für Reisende aus Europa.", en: "Travel agency for Hajj, Umrah and medical trips – organised from Europe for travellers from Europe." },
    foot_nav: { de: "Navigation", en: "Navigation" },
    foot_legal: { de: "Rechtliches", en: "Legal" },
    foot_terms: { de: "AGB", en: "Terms" },
    foot_privacy: { de: "Datenschutz", en: "Privacy" },
    foot_imprint: { de: "Impressum", en: "Imprint" },
    foot_contact: { de: "Kontakt", en: "Contact" },
    foot_copy: { de: "© 2026 Karawane Reisevermittlung. Alle Rechte vorbehalten.", en: "© 2026 Karawane Reisevermittlung. All rights reserved." },
  };

  function applyLang(lang) {
    document.documentElement.setAttribute("lang", lang);
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const entry = DICT[key];
      if (entry && entry[lang]) {
        el.innerHTML = entry[lang];
      }
    });

    document.querySelectorAll(".lang-btn, .lang-btn-m").forEach((btn) => {
      const isActive = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("bg-brass", isActive);
      btn.classList.toggle("text-parchment", isActive);
      btn.classList.toggle("text-parchment/70", !isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    try {
      localStorage.setItem("karawane_lang", lang);
    } catch (e) {
      /* localStorage unavailable — ignore, language just won't persist */
    }
  }

  function getStoredLang() {
    try {
      return localStorage.getItem("karawane_lang");
    } catch (e) {
      return null;
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const stored = getStoredLang();
    const initialLang = stored === "en" ? "en" : "de";
    applyLang(initialLang);

    document.querySelectorAll(".lang-btn, .lang-btn-m").forEach((btn) => {
      btn.addEventListener("click", () => applyLang(btn.getAttribute("data-lang")));
    });
  });
})();
