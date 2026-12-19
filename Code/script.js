/* ==========================================================================
   Zéphyr — Nettoyage & Entretien · Cotonou
   Interactions du site (JavaScript natif, sans dépendance)
   --------------------------------------------------------------------------
   Sommaire :
     1. Configuration
     2. En-tête (ombre au défilement)
     2 bis. Menu mobile (panneau de navigation + bouton « Nous contacter »)
     3. Révélation douce au défilement
     4. Accordéon FAQ (une seule réponse ouverte à la fois)
     5. Formulaire de contact (validation + envoi)
     6. Fenêtre modale « Message envoyé ! »
     7. Initialisation
   ========================================================================== */
(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Configuration
     ------------------------------------------------------------------------
     Deux façons de brancher l'envoi réel des demandes :

     a) FormSubmit (sans compte ni clé, pour un site statique) — configuration
        actuelle dans contact.html :

          window.ZEPHYR_CONFIG = {
            formProvider: "formsubmit",
            formRecipient: "adresse@exemple.com"
          };

        Les demandes sont envoyées en JSON à https://formsubmit.co/ajax/<adresse>.
        Au tout premier envoi, FormSubmit adresse un e-mail d'activation à
        cette boîte : il suffit de cliquer sur le lien pour activer la réception.

     b) Service personnalisé (Formspree, Brevo, API maison…) : renseignez l'URL
        de votre endpoint, qui recevra un POST JSON
        { nom, email, telephone, message, consentement, envoyeLe } :

          window.ZEPHYR_CONFIG = { formEndpoint: "https://formspree.io/f/VOTRE_ID" };

     Tant qu'aucune destination n'est configurée, le site fonctionne en mode
     démonstration : la validation est réelle, l'envoi est simulé et la modale
     s'ouvre. Les coordonnées affichées sont regroupées dans le HTML (header,
     footer, page contact) pour être remplacées facilement.
     ------------------------------------------------------------------------ */
  var CONFIG = {
    formProvider: "formsubmit",
    formRecipient: "",
    formEndpoint: "",
    demoDelay: 700,
    requestTimeout: 15000
  };
  if (window.ZEPHYR_CONFIG && typeof window.ZEPHYR_CONFIG === "object") {
    for (var key in window.ZEPHYR_CONFIG) {
      if (Object.prototype.hasOwnProperty.call(window.ZEPHYR_CONFIG, key)) {
        CONFIG[key] = window.ZEPHYR_CONFIG[key];
      }
    }
  }

  var motionQuery = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : { matches: false };

  function prefersReducedMotion() {
    return !!(motionQuery && motionQuery.matches);
  }

  function wait(ms) {
    return new Promise(function (resolve) {
      window.setTimeout(resolve, ms);
    });
  }

  function revealAll() {
    var nodes = document.querySelectorAll("[data-reveal]");
    Array.prototype.forEach.call(nodes, function (node) {
      node.classList.add("is-visible");
      node.removeAttribute("data-reveal");
    });
  }

  /* ------------------------------------------------------------------------
     2. En-tête : ombre discrète dès que la page défile
     ------------------------------------------------------------------------ */
  function initHeader() {
    var header = document.getElementById("siteHeader");
    if (!header) return;

    var ticking = false;
    function update() {
      header.classList.toggle("is-scrolled", window.scrollY > 6);
      ticking = false;
    }
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ------------------------------------------------------------------------
     2 bis. Menu mobile (téléphone) : ouverture / fermeture du panneau
     ------------------------------------------------------------------------
     Le panneau #siteNav contient la barre de navigation et le bouton
     « Nous contacter ». Sur desktop/tablette, il est transparent (display:
     contents) et le bouton #navToggle est masqué en CSS.
     ------------------------------------------------------------------------ */
  function initMobileNav() {
    var header = document.getElementById("siteHeader");
    var toggle = document.getElementById("navToggle");
    var panel = document.getElementById("siteNav");
    if (!header || !toggle || !panel) return;

    var desktop = window.matchMedia
      ? window.matchMedia("(min-width: 768px)")
      : null;

    function isOpen() {
      return toggle.getAttribute("aria-expanded") === "true";
    }

    function setOpen(open) {
      header.classList.toggle("is-menu-open", open);
      panel.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute(
        "aria-label",
        open ? "Fermer le menu" : "Ouvrir le menu"
      );
    }

    toggle.addEventListener("click", function () {
      setOpen(!isOpen());
    });

    // Un lien choisi referme le panneau (la navigation suit son cours).
    Array.prototype.forEach.call(panel.querySelectorAll("a"), function (link) {
      link.addEventListener("click", function () {
        if (isOpen()) setOpen(false);
      });
    });

    // Échap referme le panneau et rend le focus au bouton.
    document.addEventListener("keydown", function (event) {
      if ((event.key === "Escape" || event.key === "Esc") && isOpen()) {
        setOpen(false);
        toggle.focus();
      }
    });

    // Un clic en dehors de l'en-tête referme le panneau.
    document.addEventListener("click", function (event) {
      if (isOpen() && !header.contains(event.target)) setOpen(false);
    });

    // Passage sur tablette / desktop : on referme.
    if (desktop) {
      var onChange = function (event) {
        if (event.matches && isOpen()) setOpen(false);
      };
      if (typeof desktop.addEventListener === "function") {
        desktop.addEventListener("change", onChange);
      } else if (typeof desktop.addListener === "function") {
        desktop.addListener(onChange);
      }
    }
  }

  /* ------------------------------------------------------------------------
     3. Révélation douce au défilement
     ------------------------------------------------------------------------
     L'attribut data-reveal est retiré une fois l'animation terminée afin de
     rendre la main aux transitions de survol propres à chaque élément.
     ------------------------------------------------------------------------ */
  function initReveal() {
    var nodes = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
    if (!nodes.length) return;

    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      revealAll();
      return;
    }

    function show(node) {
      if (node.classList.contains("is-visible")) return;
      node.classList.add("is-visible");

      var delay = 0;
      var raw = node.style.getPropertyValue("--reveal-delay");
      if (raw) {
        var parsed = parseFloat(raw);
        if (!isNaN(parsed)) delay = parsed;
      }
      window.setTimeout(function () {
        node.removeAttribute("data-reveal");
        node.style.removeProperty("--reveal-delay");
      }, 760 + delay);
    }

    if (!("IntersectionObserver" in window)) {
      revealAll();
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            observer.unobserve(entry.target);
            show(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.06 }
    );

    // L'observateur se déclenche dès le premier rendu pour les éléments déjà
    // à l'écran, ce qui laisse le temps à la transition d'opacité de jouer.
    nodes.forEach(function (node) {
      observer.observe(node);
    });

    if (motionQuery && typeof motionQuery.addEventListener === "function") {
      motionQuery.addEventListener("change", function (event) {
        if (event.matches) {
          observer.disconnect();
          revealAll();
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     4. Accordéon FAQ : une seule réponse ouverte à la fois
     ------------------------------------------------------------------------ */
  function initFaq() {
    var items = Array.prototype.slice.call(document.querySelectorAll(".faq-item"));
    if (!items.length) return;

    function setItem(item, open) {
      var button = item.querySelector(".faq-question");
      var panel = item.querySelector(".faq-answer");
      item.classList.toggle("is-open", open);
      if (button) button.setAttribute("aria-expanded", open ? "true" : "false");
      if (panel) panel.setAttribute("aria-hidden", open ? "false" : "true");
    }

    items.forEach(function (item, index) {
      var button = item.querySelector(".faq-question");
      if (!button) return;

      // État initial : on respecte la classe is-open présente dans le HTML
      // (la première question est ouverte au chargement).
      setItem(item, item.classList.contains("is-open"));

      button.addEventListener("click", function () {
        var isOpen = item.classList.contains("is-open");
        if (isOpen) {
          setItem(item, false);
          return;
        }
        items.forEach(function (other) {
          setItem(other, other === item);
        });
      });

      // Navigation clavier par flèches entre les questions (agrément)
      button.addEventListener("keydown", function (event) {
        var key = event.key;
        var target = null;
        if (key === "ArrowDown") target = items[(index + 1) % items.length];
        else if (key === "ArrowUp") target = items[(index - 1 + items.length) % items.length];
        else if (key === "Home") target = items[0];
        else if (key === "End") target = items[items.length - 1];
        if (!target) return;
        var targetButton = target.querySelector(".faq-question");
        if (targetButton) {
          event.preventDefault();
          targetButton.focus();
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Fenêtre modale « Message envoyé ! »
     ------------------------------------------------------------------------ */
  function createModal() {
    var modal = document.getElementById("successModal");
    if (!modal) return null;

    var dialog = modal.querySelector(".modal__dialog");
    var closeButton = modal.querySelector(".modal__close");
    var FOCUSABLE =
      'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
    var lastFocused = null;
    var closeTimer = null;
    var opened = false;

    function focusableItems() {
      return Array.prototype.slice.call(modal.querySelectorAll(FOCUSABLE)).filter(function (el) {
        return el.offsetWidth > 0 || el.offsetHeight > 0 || el.getClientRects().length > 0;
      });
    }

    function onKeydown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== "Tab") return;

      var items = focusableItems();
      if (!items.length) {
        event.preventDefault();
        if (dialog) dialog.focus();
        return;
      }
      var first = items[0];
      var last = items[items.length - 1];
      var active = document.activeElement;

      if (event.shiftKey) {
        if (active === first || active === dialog || !modal.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !modal.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    }

    function open(trigger) {
      if (opened) return;
      opened = true;
      // Élément à re-focaliser à la fermeture : le déclencheur s'il est fourni
      // (ex. bouton d'envoi, qui perd le focus lorsqu'il est désactivé),
      // sinon l'élément actif au moment de l'ouverture.
      lastFocused =
        trigger && typeof trigger.focus === "function" ? trigger : document.activeElement;

      if (closeTimer) {
        window.clearTimeout(closeTimer);
        closeTimer = null;
      }
      modal.classList.remove("is-closing");
      modal.hidden = false;
      // Force le navigateur à recalculer les styles pour rejouer l'animation.
      void modal.offsetWidth;
      modal.classList.add("is-open");
      document.body.classList.add("modal-open");
      document.addEventListener("keydown", onKeydown);

      window.setTimeout(function () {
        if (!opened) return;
        if (dialog) {
          dialog.focus({ preventScroll: true });
        } else if (closeButton) {
          closeButton.focus({ preventScroll: true });
        }
      }, prefersReducedMotion() ? 0 : 60);
    }

    function finishClose() {
      modal.hidden = true;
      modal.classList.remove("is-closing");
      closeTimer = null;
    }

    function close() {
      if (!opened) return;
      opened = false;
      modal.classList.remove("is-open");
      document.body.classList.remove("modal-open");
      document.removeEventListener("keydown", onKeydown);

      if (prefersReducedMotion()) {
        finishClose();
      } else {
        modal.classList.add("is-closing");
        closeTimer = window.setTimeout(finishClose, 230);
      }

      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus({ preventScroll: true });
      }
    }

    modal.addEventListener("click", function (event) {
      var target = event.target;
      if (target && target.closest && target.closest("[data-modal-close]")) {
        event.preventDefault();
        close();
      }
    });

    modal.addEventListener("keydown", function (event) {
      if (event.key === "Enter" && event.target === dialog) {
        // Rien à faire : le dialogue n'est pas un bouton.
      }
    });

    return { open: open, close: close };
  }

  /* ------------------------------------------------------------------------
     6. Formulaire de contact : validation côté client puis envoi
     ------------------------------------------------------------------------ */
  function initContactForm(modal) {
    var form = document.getElementById("quoteForm");
    if (!form) return;

    var submitButton = form.querySelector('button[type="submit"]');
    var submitLabel = submitButton ? submitButton.querySelector(".btn__label") : null;
    var submitLabelDefault = submitLabel ? submitLabel.textContent : "";
    var statusBox = document.getElementById("formStatus");
    var submitting = false;
    var attempted = false;

    var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    var PHONE_RE = /^[+0-9().\s-]+$/;

    var RULES = {
      nom: function (value) {
        var v = value.trim();
        if (!v) return "Merci d'indiquer votre nom.";
        if (v.length < 2) return "Votre nom doit contenir au moins 2 caractères.";
        if (v.length > 80) return "Votre nom ne doit pas dépasser 80 caractères.";
        return "";
      },
      email: function (value) {
        var v = value.trim();
        if (!v) return "Merci d'indiquer votre adresse e-mail.";
        if (!EMAIL_RE.test(v) || v.length > 120) return "Veuillez saisir une adresse e-mail valide (ex. : nom@exemple.com).";
        return "";
      },
      telephone: function (value) {
        var v = value.trim();
        if (!v) return ""; // Champ facultatif
        var digits = v.replace(/\D/g, "");
        if (!PHONE_RE.test(v) || digits.length < 8 || digits.length > 15) {
          return "Veuillez saisir un numéro de téléphone valide (8 à 15 chiffres).";
        }
        return "";
      },
      message: function (value) {
        var v = value.trim();
        if (!v) return "Merci de décrire votre demande.";
        if (v.length < 10) return "Votre message doit contenir au moins 10 caractères.";
        if (v.length > 2000) return "Votre message ne doit pas dépasser 2 000 caractères.";
        return "";
      },
      consentement: function (value, control) {
        if (!control.checked) return "Merci d'accepter l'utilisation de vos données pour envoyer votre demande.";
        return "";
      }
    };

    function getControl(name) {
      return form.elements[name];
    }

    function getWrapper(name) {
      return form.querySelector('[data-field="' + name + '"]');
    }

    function getErrorBox(name) {
      var wrapper = getWrapper(name);
      return wrapper ? wrapper.querySelector(".field__error") : null;
    }

    function valueOf(name) {
      var control = getControl(name);
      if (!control) return "";
      if (control.type === "checkbox") return control.checked ? "1" : "";
      return control.value || "";
    }

    function validateField(name) {
      var control = getControl(name);
      var wrapper = getWrapper(name);
      var errorBox = getErrorBox(name);
      var rule = RULES[name];
      if (!control || !wrapper || !rule) return "";

      var message = rule(valueOf(name), control) || "";
      var hasError = message !== "";
      wrapper.classList.toggle("has-error", hasError);
      control.setAttribute("aria-invalid", hasError ? "true" : "false");
      if (errorBox) errorBox.textContent = message;
      return message;
    }

    function clearField(name) {
      var control = getControl(name);
      var wrapper = getWrapper(name);
      var errorBox = getErrorBox(name);
      if (wrapper) wrapper.classList.remove("has-error");
      if (control) control.removeAttribute("aria-invalid");
      if (errorBox) errorBox.textContent = "";
    }

    function clearAll() {
      Object.keys(RULES).forEach(clearField);
      hideStatus();
    }

    function showStatus(text) {
      if (!statusBox) return;
      statusBox.textContent = text;
      statusBox.hidden = false;
    }

    function hideStatus() {
      if (!statusBox) return;
      statusBox.hidden = true;
      statusBox.textContent = "";
    }

    function setSubmitting(state) {
      submitting = state;
      if (!submitButton) return;
      submitButton.disabled = state;
      submitButton.classList.toggle("is-loading", state);
      submitButton.setAttribute("aria-busy", state ? "true" : "false");
      if (submitLabel) {
        submitLabel.textContent = state ? "Envoi en cours…" : submitLabelDefault;
      }
    }

    function buildPayload() {
      return {
        nom: valueOf("nom").trim(),
        email: valueOf("email").trim(),
        telephone: valueOf("telephone").trim(),
        message: valueOf("message").trim(),
        consentement: !!(getControl("consentement") && getControl("consentement").checked),
        envoyeLe: new Date().toISOString()
      };
    }

    // Prépare la requête d'envoi. Retourne null en mode démonstration
    // (aucune destination configurée).
    function buildRequest(payload) {
      if (CONFIG.formEndpoint) {
        // Service personnalisé (Formspree, Brevo, API maison…) : POST JSON brut.
        return { url: CONFIG.formEndpoint, body: payload };
      }
      if (CONFIG.formRecipient && CONFIG.formProvider === "formsubmit") {
        // FormSubmit AJAX : champs du message + options propres au service.
        var body = {
          _subject: "Nouvelle demande de devis — Zéphyr",
          _template: "table",
          _captcha: "false",
          _replyto: payload.email
        };
        Object.keys(payload).forEach(function (key) {
          body[key] = payload[key];
        });
        return {
          url:
            "https://formsubmit.co/ajax/" +
            encodeURIComponent(CONFIG.formRecipient),
          body: body
        };
      }
      return null;
    }

    function sendPayload(payload) {
      var request = buildRequest(payload);
      if (!request) {
        // Mode démonstration : aucun envoi réel, simple délai pour le retour visuel.
        return wait(CONFIG.demoDelay);
      }

      var controller =
        typeof AbortController === "function" ? new AbortController() : null;
      var timer = controller
        ? window.setTimeout(function () {
            controller.abort();
          }, CONFIG.requestTimeout)
        : null;
      var options = {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(request.body)
      };
      if (controller) options.signal = controller.signal;

      return fetch(request.url, options)
        .then(function (response) {
          return response.text().then(function (text) {
            var data = null;
            try {
              data = text ? JSON.parse(text) : null;
            } catch (error) {
              data = null;
            }
            if (!response.ok) {
              throw new Error("HTTP " + response.status);
            }
            // FormSubmit répond { success: "true" } ; un refus vaut "false".
            if (data && (data.success === false || data.success === "false")) {
              throw new Error(data.message || "Envoi refusé");
            }
            return data || response;
          });
        })
        .then(
          function (result) {
            if (timer) window.clearTimeout(timer);
            return result;
          },
          function (error) {
            if (timer) window.clearTimeout(timer);
            throw error;
          }
        );
    }

    // Validation en direct : uniquement sur les champs déjà en erreur,
    // pour rester discret et ne pas signaler un champ à peine commencé.
    Object.keys(RULES).forEach(function (name) {
      var control = getControl(name);
      if (!control) return;
      var eventName = control.type === "checkbox" ? "change" : "input";
      control.addEventListener(eventName, function () {
        if (!attempted) return;
        var wrapper = getWrapper(name);
        if (!wrapper) return;
        if (wrapper.classList.contains("has-error") || control.type === "checkbox") {
          validateField(name);
        }
      });
      control.addEventListener("blur", function () {
        if (control.type === "checkbox") return;
        var value = valueOf(name);
        if (value.trim() === "" && !attempted) return;
        validateField(name);
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (submitting) return;
      attempted = true;
      hideStatus();

      var firstInvalid = null;
      Object.keys(RULES).forEach(function (name) {
        var message = validateField(name);
        if (message && !firstInvalid) firstInvalid = getControl(name);
      });

      if (firstInvalid) {
        if (typeof firstInvalid.focus === "function") firstInvalid.focus();
        return;
      }

      var payload = buildPayload();
      setSubmitting(true);

      sendPayload(payload)
        .then(function () {
          form.reset();
          attempted = false;
          clearAll();
          setSubmitting(false);
          if (modal) {
            modal.open(submitButton);
          } else {
            showStatus("Merci, votre message a bien été pris en compte.");
          }
        })
        .catch(function () {
          setSubmitting(false);
          showStatus(
            "L'envoi a échoué. Vérifiez votre connexion puis réessayez dans un instant."
          );
        });
    });
  }

  /* ------------------------------------------------------------------------
     7. Initialisation
     ------------------------------------------------------------------------ */
  function init() {
    // Filet de sécurité : si une interaction échoue, le contenu reste visible.
    try {
      initHeader();
    } catch (error) {
      /* silencieux */
    }
    try {
      initMobileNav();
    } catch (error) {
      /* silencieux */
    }
    try {
      initFaq();
    } catch (error) {
      /* silencieux */
    }
    var modal = null;
    try {
      modal = createModal();
    } catch (error) {
      modal = null;
    }
    try {
      initContactForm(modal);
    } catch (error) {
      /* silencieux */
    }
    try {
      initReveal();
    } catch (error) {
      revealAll();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  // Dernier recours : une erreur imprévue ne doit jamais laisser la page masquée.
  window.addEventListener("error", function () {
    revealAll();
  });
})();
