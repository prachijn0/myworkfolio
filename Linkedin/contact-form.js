(function () {
  var CONTACT_EMAIL = "prachijn0@gmail.com";

  function setNextRedirect() {
    var nextField = document.getElementById("contact-next");
    if (!nextField) return;

    var path = window.location.pathname.replace(/[^/]*$/, "linkedin-contact.html");
    nextField.value = window.location.origin + path + "?sent=1";
  }

  function showSentBanner() {
    var params = new URLSearchParams(window.location.search);
    if (params.get("sent") !== "1") return;

    var banner = document.getElementById("contact-form-status");
    if (!banner) return;

    banner.hidden = false;
    banner.className = "contact-form-status contact-form-status-success";
    banner.textContent =
      "Thanks — your message was sent. I’ll reply to the email address you provided as soon as I can.";

    var form = document.getElementById("contact-form");
    if (form) form.scrollIntoView({ behavior: "smooth", block: "start" });

    if (window.history.replaceState) {
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }

  function bindForm() {
    var form = document.getElementById("contact-form");
    if (!form) return;

    form.addEventListener("submit", function () {
      var subjectField = form.querySelector('input[name="subject"]');
      var subjectHidden = document.getElementById("contact-email-subject");
      var replyField = form.querySelector('input[name="email"]');

      if (subjectField && subjectHidden && subjectField.value.trim()) {
        subjectHidden.value = "Portfolio contact: " + subjectField.value.trim();
      }

      if (replyField) {
        var replyHidden = document.getElementById("contact-replyto");
        if (replyHidden) replyHidden.value = replyField.value.trim();
      }

      var submitBtn = form.querySelector(".contact-submit");
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending…";
      }
    });
  }

  function init() {
    setNextRedirect();
    showSentBanner();
    bindForm();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  window.CONTACT_EMAIL = CONTACT_EMAIL;
})();
