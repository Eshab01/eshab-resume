(function () {
  var root = document.documentElement;
  var storedTheme = null;

  try {
    storedTheme = window.localStorage.getItem("eshab-resume-theme");
  } catch (error) {
    storedTheme = null;
  }

  if (storedTheme === "dark" || storedTheme === "light") {
    root.setAttribute("data-theme", storedTheme);
  } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    root.setAttribute("data-theme", "dark");
  }

  function syncToggleLabel() {
    var toggle = document.querySelector(".theme-toggle");
    if (!toggle) {
      return;
    }
    var isDark = root.getAttribute("data-theme") === "dark";
    toggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    toggle.setAttribute("aria-pressed", isDark ? "true" : "false");
  }

  function markActiveNav() {
    var page = window.location.pathname.split("/").pop() || "index.html";
    var links = document.querySelectorAll(".nav-links a");
    links.forEach(function (link) {
      var target = link.getAttribute("href");
      if (target === page) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
      }
    });
  }

  function setupReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (item) {
        item.classList.add("visible");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    items.forEach(function (item) {
      observer.observe(item);
    });
  }

  function setupStagger() {
    var groups = document.querySelectorAll("[data-stagger]");
    groups.forEach(function (group) {
      var children = group.querySelectorAll(".reveal");
      children.forEach(function (child, index) {
        child.style.setProperty("--delay", (index % 6) * 0.08 + "s");
      });
    });
  }

  function setupScrollProgress() {
    var bar = document.createElement("div");
    bar.className = "scroll-progress";
    bar.setAttribute("aria-hidden", "true");
    document.body.appendChild(bar);
    function update() {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var ratio = max > 0 ? window.scrollY / max : 0;
      bar.style.width = Math.min(100, Math.max(0, ratio * 100)) + "%";
    }
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  function setupBackToTop() {
    var button = document.createElement("button");
    button.className = "back-to-top";
    button.type = "button";
    button.setAttribute("aria-label", "Back to top");
    button.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>';
    document.body.appendChild(button);
    function update() {
      button.classList.toggle("show", window.scrollY > 560);
    }
    window.addEventListener("scroll", update, { passive: true });
    button.addEventListener("click", function () {
      var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    });
    update();
  }

  function setupHeroLetters() {
    var heading = document.querySelector(".hero h1");
    if (!heading) {
      return;
    }
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      return;
    }
    heading.setAttribute("aria-label", heading.textContent.trim());
    var index = 0;
    function split(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (child) {
        if (child.nodeType === 3) {
          var fragment = document.createDocumentFragment();
          child.textContent.split("").forEach(function (letter) {
            if (letter === " ") {
              fragment.appendChild(document.createTextNode(" "));
              return;
            }
            var span = document.createElement("span");
            span.className = "hero-letter";
            span.setAttribute("aria-hidden", "true");
            span.style.setProperty("--letter-delay", index * 0.045 + "s");
            span.textContent = letter;
            fragment.appendChild(span);
            index += 1;
          });
          node.replaceChild(fragment, child);
        } else if (child.nodeType === 1) {
          child.setAttribute("aria-hidden", "true");
          split(child);
        }
      });
    }
    split(heading);
    heading.classList.add("letters-ready");
  }

  function setupMagneticButtons() {
    var fine = window.matchMedia && window.matchMedia("(pointer: fine)").matches;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) {
      return;
    }
    document.querySelectorAll(".btn-primary").forEach(function (button) {
      button.addEventListener("pointermove", function (event) {
        var rect = button.getBoundingClientRect();
        var x = event.clientX - rect.left - rect.width / 2;
        var y = event.clientY - rect.top - rect.height / 2;
        button.style.transform = "translate(" + (x * 0.18).toFixed(1) + "px, " + (y * 0.32 - 2).toFixed(1) + "px)";
      });
      button.addEventListener("pointerleave", function () {
        button.style.transform = "";
      });
    });
  }

  function setupHeroParallax() {
    var hero = document.querySelector(".hero");
    var fine = window.matchMedia && window.matchMedia("(pointer: fine)").matches;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!hero || !fine || reduce) {
      return;
    }
    hero.addEventListener("pointermove", function (event) {
      var rect = hero.getBoundingClientRect();
      var x = (event.clientX - rect.left) / rect.width - 0.5;
      var y = (event.clientY - rect.top) / rect.height - 0.5;
      hero.style.setProperty("--parallax-x", (x * 26).toFixed(1) + "px");
      hero.style.setProperty("--parallax-y", (y * 20).toFixed(1) + "px");
    });
    hero.addEventListener("pointerleave", function () {
      hero.style.setProperty("--parallax-x", "0px");
      hero.style.setProperty("--parallax-y", "0px");
    });
  }

  function setupCardTilt() {
    var fine = window.matchMedia && window.matchMedia("(pointer: fine)").matches;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) {
      return;
    }
    document.querySelectorAll(".project-card").forEach(function (card) {
      card.addEventListener("pointermove", function (event) {
        var rect = card.getBoundingClientRect();
        var x = (event.clientX - rect.left) / rect.width - 0.5;
        var y = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = "perspective(900px) rotateX(" + (-y * 5).toFixed(2) + "deg) rotateY(" + (x * 6).toFixed(2) + "deg) translateY(-5px)";
      });
      card.addEventListener("pointerleave", function () {
        card.style.transform = "";
      });
    });
  }

  function setupTimelineDraw() {
    var timeline = document.querySelector(".timeline");
    if (!timeline) {
      return;
    }
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      timeline.style.setProperty("--timeline-progress", "1");
      return;
    }
    function update() {
      var rect = timeline.getBoundingClientRect();
      var start = window.innerHeight * 0.82;
      var progress = (start - rect.top) / Math.max(1, rect.height);
      timeline.style.setProperty("--timeline-progress", String(Math.min(1, Math.max(0, progress))));
    }
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  function setupCounters() {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      return;
    }
    var counters = [];
    document.querySelectorAll(".highlight-card .big").forEach(function (el) {
      var original = el.textContent.trim();
      if (!/^\d+$/.test(original)) {
        return;
      }
      var target = parseInt(original, 10);
      var pad = original.length;
      var shown = document.createElement("span");
      shown.setAttribute("aria-hidden", "true");
      shown.textContent = String(0).padStart(pad, "0");
      var spoken = document.createElement("span");
      spoken.className = "visually-hidden";
      spoken.textContent = original;
      el.textContent = "";
      el.appendChild(shown);
      el.appendChild(spoken);
      counters.push({ shown: shown, target: target, pad: pad });
    });
    if (!counters.length) {
      return;
    }
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) {
            return;
          }
          observer.unobserve(entry.target);
          var item = counters.filter(function (c) { return c.shown === entry.target.querySelector("span"); })[0];
          if (!item) {
            return;
          }
          var start = null;
          function tick(now) {
            if (!start) {
              start = now;
            }
            var progress = Math.min(1, (now - start) / 900);
            var eased = 1 - Math.pow(1 - progress, 3);
            item.shown.textContent = String(Math.round(item.target * eased)).padStart(item.pad, "0");
            if (progress < 1) {
              window.requestAnimationFrame(tick);
            }
          }
          window.requestAnimationFrame(tick);
        });
      },
      { threshold: 0.4 }
    );
    document.querySelectorAll(".highlight-card .big").forEach(function (el) {
      if (el.querySelector("span")) {
        observer.observe(el);
      }
    });
  }

  function setupCopyEmail() {
    var button = document.querySelector("[data-copy-email]");
    if (!button) {
      return;
    }
    var label = button.querySelector("[data-copy-label]");
    var status = document.querySelector("[data-copy-status]");
    var address = button.getAttribute("data-copy-email");
    var timer = null;
    function done(ok) {
      button.classList.toggle("copied", ok);
      if (label) {
        label.textContent = ok ? "Copied" : "Copy my email address";
      }
      if (status) {
        status.textContent = ok ? address + " is on your clipboard." : "Copy did not work here, the address is " + address + ".";
      }
      window.clearTimeout(timer);
      timer = window.setTimeout(function () {
        button.classList.remove("copied");
        if (label) {
          label.textContent = "Copy my email address";
        }
        if (status) {
          status.textContent = "";
        }
      }, 3200);
    }
    button.addEventListener("click", function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(address).then(function () { done(true); }, function () { done(false); });
        return;
      }
      var field = document.createElement("textarea");
      field.value = address;
      field.setAttribute("readonly", "");
      field.style.position = "absolute";
      field.style.left = "-9999px";
      document.body.appendChild(field);
      field.select();
      var ok = false;
      try {
        ok = document.execCommand("copy");
      } catch (error) {
        ok = false;
      }
      document.body.removeChild(field);
      done(ok);
    });
  }

  function setupYear() {
    var year = document.querySelector("[data-year]");
    if (year) {
      year.textContent = String(new Date().getFullYear());
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    var toggle = document.querySelector(".theme-toggle");
    if (toggle) {
      toggle.addEventListener("click", function () {
        var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        root.setAttribute("data-theme", next);
        try {
          window.localStorage.setItem("eshab-resume-theme", next);
        } catch (error) {
          return;
        }
        syncToggleLabel();
      });
    }

    syncToggleLabel();
    setupHeroLetters();
    markActiveNav();
    setupStagger();
    setupReveal();
    setupYear();
    setupScrollProgress();
    setupBackToTop();
    setupMagneticButtons();
    setupHeroParallax();
    setupCardTilt();
    setupTimelineDraw();
    setupCounters();
    setupCopyEmail();
  });
})();
