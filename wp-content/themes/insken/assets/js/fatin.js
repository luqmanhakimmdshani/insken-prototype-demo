// ----------------------------------------------------------
// mobile sticky filter for search and filter v3
//----------------------------------------------------------
document.addEventListener("DOMContentLoaded", function () {
  const MOBILE_WIDTH = 768;
  let btnWrapper = null;
  let isOpen = false;

  const isMobile = () => window.innerWidth < MOBILE_WIDTH;

  /**
   * Improved Target Finder:
   * Heavily prioritizes the filter inside the currently ACTIVE tab.
   */
  function getTargetFilter() {
    // Look specifically for the filter inside the panel that has the 'vc_active' class
    const activePanel = document.querySelector(".vc_tta-panel.vc_active");
    if (activePanel) {
      const filter = activePanel.querySelector(".filter-column");
      if (filter) return filter;
    }

    // Fallback: If no active tab found, grab any visible filter column
    const filters = document.querySelectorAll(".filter-column");
    for (let f of filters) {
      if (f.offsetWidth > 0 || f.offsetHeight > 0) return f;
    }
    return document.querySelector(".filter-column");
  }

  function createButton() {
    if (document.querySelector(".mobile-filter-button-wrapper")) return;

    btnWrapper = document.createElement("div");
    btnWrapper.className = "mobile-filter-button-wrapper";
    btnWrapper.innerHTML = `
      <button type="button" class="mobile-side-btn" style="
        width:52px; height:52px; border-radius:50%; background:#b69562; 
        color:#fff; border:none; font-size:18px; cursor:pointer; 
        box-shadow:0 6px 20px rgba(0,0,0,.25); transition: all 0.3s ease;
        display: flex; align-items: center; justify-content: center;">
        <i class="fas fa-filter"></i>
      </button>`;

    Object.assign(btnWrapper.style, {
      position: "fixed",
      bottom: "25%",
      right: "5%",
      zIndex: "999999",
    });

    document.body.appendChild(btnWrapper);
  }

  function toggleFilter(forceState = null) {
    const filterCol = getTargetFilter();
    if (!filterCol) return;

    const targetOpen = forceState !== null ? forceState : !isOpen;

    if (targetOpen) {
      filterCol.style.setProperty("display", "block", "important");

      // Only scroll if we are opening it
      if (!isOpen) {
        // Higher offset (120) ensures the search input is clearly visible
        const offset = 140;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = filterCol.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }

      updateButtonState(true);
      isOpen = true;
    } else {
      filterCol.style.setProperty("display", "none", "important");
      updateButtonState(false);
      isOpen = false;
    }
  }

  function updateButtonState(active) {
    const btn = document.querySelector(".mobile-side-btn");
    if (!btn) return;
    btn.innerHTML = active
      ? '<i class="fas fa-times"></i>'
      : '<i class="fas fa-filter"></i>';
    btn.style.background = active ? "#d9534f" : "#b69562";
  }

  function handleLayout() {
    const filterCol = getTargetFilter();
    if (!filterCol) return;

    if (isMobile()) {
      createButton();
      // Keep state consistent on resize/re-layout
      filterCol.style.setProperty(
        "display",
        isOpen ? "block" : "none",
        "important",
      );
    } else {
      if (btnWrapper) {
        btnWrapper.remove();
        btnWrapper = null;
      }
      filterCol.style.display = "";
      isOpen = false;
    }
  }

  document.addEventListener("click", function (e) {
    const btn = e.target.closest(".mobile-side-btn");
    const filterCol = getTargetFilter();

    // 1. Toggle Button (User manually opens/closes)
    if (btn) {
      toggleFilter();
      return;
    }

    // 2. Clicked Outside the filter area?
    // We close it only if they click the background, NOT when they click inside the filter.
    if (isOpen && filterCol && !filterCol.contains(e.target) && isMobile()) {
      // Don't close if they are clicking a tab header
      if (!e.target.closest(".vc_tta-tab")) {
        toggleFilter(false);
      }
    }

    // 3. Handle Tab Clicks (OKU, Alumni, etc.)
    if (e.target.closest(".vc_tta-tab")) {
      // We force close the filter when switching tabs to avoid visual bugs
      isOpen = false;
      setTimeout(handleLayout, 500);
    }
  });

  // REMOVED: The "change" auto-close logic is gone.
  // Now user can click multiple categories in OKU without the menu disappearing.

  window.addEventListener("resize", handleLayout);

  // Initial run
  handleLayout();
});

// ----------------------------------------------------------------------------------
// add a lable on snf search text field when user start typing
// ----------------------------------------------------------------------------------
document.addEventListener("DOMContentLoaded", function () {
  const inputs = document.querySelectorAll(
    ".filter-column .search-filter-input-text__input",
  );

  if (!inputs.length) return;

  inputs.forEach((input) => {
    const container = input.closest(".search-filter-input-text");
    if (!container) return;

    if (container.querySelector(".sf-enter-bubble")) return;

    const bubble = document.createElement("div");
    bubble.className = "sf-enter-bubble";
    bubble.textContent = "Enter to search";

    container.style.position = "relative";
    container.appendChild(bubble);

    input.addEventListener("input", function () {
      bubble.classList.toggle("is-visible", input.value.length > 0);
    });

    input.addEventListener("blur", function () {
      bubble.classList.remove("is-visible");
    });
  });
});

// --------------------------------------------------------------------------------------
// fix search and filter luar negara on top
// ---------------------------------------------------------------------------------------
(function () {
  function reorderLuarNegara(scope = document) {
    const fields = scope.querySelectorAll(
      ".sf-field-taxonomy, .search-filter, .sf-field",
    );

    fields.forEach((field) => {
      const ul = field.querySelector("ul");
      if (!ul) return;

      const topLevel = Array.from(ul.children).filter(
        (li) => li.parentElement === ul,
      );

      const luar = topLevel.find((li) =>
        li.textContent.trim().startsWith("Luar Negara"),
      );

      if (luar && ul.firstElementChild !== luar) {
        ul.prepend(luar);
      }
    });
  }

  //  run once on load (alumni / default)
  document.addEventListener("DOMContentLoaded", function () {
    reorderLuarNegara();
  });

  // watch for dynamically injected content (OKU tab)
  const observer = new MutationObserver((mutations) => {
    mutations.forEach((m) => {
      m.addedNodes.forEach((node) => {
        if (!(node instanceof HTMLElement)) return;

        // only react if Lokasi filter appears
        if (
          node.querySelector?.(".sf-field-taxonomy, .search-filter, .sf-field")
        ) {
          reorderLuarNegara(node);
        }
      });
    });
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
  });
})();
