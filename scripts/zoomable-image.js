(function () {
  "use strict";

  const marker = "#zoomable-image";
  const minimumScale = 1;
  const maximumScale = 4;
  const buttonStep = 0.25;

  function clamp(value, minimum, maximum) {
    return Math.min(maximum, Math.max(minimum, value));
  }

  function makeButton(label, text, className) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `zoomable-image__button ${className}`;
    button.setAttribute("aria-label", label);
    button.title = label;
    button.textContent = text;
    return button;
  }

  function midpoint(first, second) {
    return {
      x: (first.x + second.x) / 2,
      y: (first.y + second.y) / 2,
    };
  }

  function distance(first, second) {
    return Math.hypot(second.x - first.x, second.y - first.y);
  }

  function enhanceImage(anchor) {
    if (anchor.dataset.zoomableReady === "true") {
      return;
    }

    const image = anchor.querySelector(":scope > img");
    if (!image) {
      return;
    }

    anchor.dataset.zoomableReady = "true";

    const originalReference = anchor.getAttribute("href").replace(marker, "");
    const description = image.getAttribute("alt") || "圖片";
    const figure = document.createElement("figure");
    const viewport = document.createElement("div");
    const stage = document.createElement("div");
    const toolbar = document.createElement("div");
    const caption = document.createElement("figcaption");
    const status = document.createElement("span");

    figure.className = "zoomable-image";
    figure.dataset.zoomableReady = "true";

    viewport.className = "zoomable-image__viewport";
    viewport.tabIndex = 0;
    viewport.setAttribute("role", "region");
    viewport.setAttribute("aria-label", `可縮放圖片：${description}`);

    stage.className = "zoomable-image__stage";
    image.classList.add("zoomable-image__image");
    image.draggable = false;
    stage.appendChild(image);

    toolbar.className = "zoomable-image__toolbar";
    toolbar.setAttribute("aria-label", "圖片縮放控制");

    const zoomOut = makeButton("縮小圖片", "−", "zoomable-image__zoom-out");
    const reset = makeButton(
      "重設縮放，目前 100%",
      "100%",
      "zoomable-image__zoom-level",
    );
    const zoomIn = makeButton("放大圖片", "+", "zoomable-image__zoom-in");
    const original = document.createElement("a");

    original.className = "zoomable-image__original";
    original.href = originalReference;
    original.target = "_blank";
    original.rel = "noopener";
    original.textContent = "原圖 ↗";
    original.setAttribute("aria-label", `在新分頁開啟原圖：${description}`);

    toolbar.append(zoomOut, reset, zoomIn, original);

    caption.className = "zoomable-image__caption";
    caption.innerHTML =
      '<span class="zoomable-image__desktop-help">拖曳移動 · <kbd>⌘</kbd> / <kbd>Ctrl</kbd> ＋滾輪縮放 · 雙擊切換</span>' +
      '<span class="zoomable-image__mobile-help">雙指縮放 · 放大後拖曳移動</span>';

    status.className = "zoomable-image__status";
    status.setAttribute("aria-live", "polite");
    caption.appendChild(status);

    figure.append(viewport, caption);
    viewport.append(stage, toolbar);

    const parent = anchor.parentElement;
    if (
      parent &&
      parent.tagName === "P" &&
      parent.children.length === 1 &&
      parent.textContent.trim() === ""
    ) {
      parent.replaceWith(figure);
    } else {
      anchor.replaceWith(figure);
    }

    const state = { scale: 1, x: 0, y: 0 };
    const pointers = new Map();
    let dragStart = null;
    let pinchStart = null;

    function constrainedPosition(x, y, scale = state.scale) {
      const bounds = viewport.getBoundingClientRect();
      const maximumX = (bounds.width * (scale - 1)) / 2;
      const maximumY = (bounds.height * (scale - 1)) / 2;

      return {
        x: clamp(x, -maximumX, maximumX),
        y: clamp(y, -maximumY, maximumY),
      };
    }

    function render(announce = false) {
      const position = constrainedPosition(state.x, state.y);
      state.x = position.x;
      state.y = position.y;
      stage.style.transform = `translate3d(${state.x}px, ${state.y}px, 0) scale(${state.scale})`;

      const percentage = Math.round(state.scale * 100);
      reset.textContent = `${percentage}%`;
      reset.setAttribute("aria-label", `重設縮放，目前 ${percentage}%`);
      zoomOut.disabled = state.scale <= minimumScale;
      zoomIn.disabled = state.scale >= maximumScale;
      viewport.classList.toggle("is-zoomed", state.scale > minimumScale);

      if (announce) {
        status.textContent = `圖片縮放比例 ${percentage}%`;
      }
    }

    function setScale(nextScale, clientX, clientY, announce = false) {
      const boundedScale = clamp(nextScale, minimumScale, maximumScale);
      const bounds = viewport.getBoundingClientRect();
      const focusX = clientX - bounds.left - bounds.width / 2;
      const focusY = clientY - bounds.top - bounds.height / 2;
      const ratio = boundedScale / state.scale;

      state.x = focusX - (focusX - state.x) * ratio;
      state.y = focusY - (focusY - state.y) * ratio;
      state.scale = boundedScale;
      render(announce);
    }

    function setScaleAtCenter(nextScale, announce = true) {
      const bounds = viewport.getBoundingClientRect();
      setScale(
        nextScale,
        bounds.left + bounds.width / 2,
        bounds.top + bounds.height / 2,
        announce,
      );
    }

    function resetView(announce = true) {
      state.scale = minimumScale;
      state.x = 0;
      state.y = 0;
      render(announce);
    }

    zoomOut.addEventListener("click", function () {
      setScaleAtCenter(state.scale - buttonStep);
    });

    zoomIn.addEventListener("click", function () {
      setScaleAtCenter(state.scale + buttonStep);
    });

    reset.addEventListener("click", function () {
      resetView();
    });

    viewport.addEventListener(
      "wheel",
      function (event) {
        if (!event.ctrlKey && !event.metaKey) {
          return;
        }

        event.preventDefault();
        const multiplier = Math.exp(-event.deltaY * 0.002);
        setScale(state.scale * multiplier, event.clientX, event.clientY);
      },
      { passive: false },
    );

    viewport.addEventListener("dblclick", function (event) {
      event.preventDefault();
      if (state.scale > minimumScale) {
        resetView();
      } else {
        setScale(2, event.clientX, event.clientY, true);
      }
    });

    viewport.addEventListener("keydown", function (event) {
      const panDistance = event.shiftKey ? 60 : 30;

      if (event.key === "+" || event.key === "=") {
        event.preventDefault();
        setScaleAtCenter(state.scale + buttonStep);
      } else if (event.key === "-") {
        event.preventDefault();
        setScaleAtCenter(state.scale - buttonStep);
      } else if (event.key === "0" || event.key === "Escape") {
        event.preventDefault();
        resetView();
      } else if (state.scale > minimumScale && event.key.startsWith("Arrow")) {
        event.preventDefault();
        if (event.key === "ArrowLeft") state.x += panDistance;
        if (event.key === "ArrowRight") state.x -= panDistance;
        if (event.key === "ArrowUp") state.y += panDistance;
        if (event.key === "ArrowDown") state.y -= panDistance;
        render();
      }
    });

    viewport.addEventListener("pointerdown", function (event) {
      if (event.pointerType === "mouse" && event.button !== 0) {
        return;
      }

      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      viewport.setPointerCapture(event.pointerId);

      if (pointers.size === 1 && state.scale > minimumScale) {
        dragStart = {
          pointerX: event.clientX,
          pointerY: event.clientY,
          x: state.x,
          y: state.y,
        };
        viewport.classList.add("is-dragging");
        event.preventDefault();
      }

      if (pointers.size === 2) {
        const [first, second] = [...pointers.values()];
        const center = midpoint(first, second);
        const bounds = viewport.getBoundingClientRect();
        pinchStart = {
          distance: distance(first, second),
          scale: state.scale,
          contentX:
            (center.x - bounds.left - bounds.width / 2 - state.x) /
            state.scale,
          contentY:
            (center.y - bounds.top - bounds.height / 2 - state.y) /
            state.scale,
        };
        dragStart = null;
        viewport.classList.add("is-dragging");
        event.preventDefault();
      }
    });

    viewport.addEventListener("pointermove", function (event) {
      if (!pointers.has(event.pointerId)) {
        return;
      }

      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

      if (pointers.size === 2 && pinchStart) {
        event.preventDefault();
        const [first, second] = [...pointers.values()];
        const center = midpoint(first, second);
        const bounds = viewport.getBoundingClientRect();
        const nextScale = clamp(
          pinchStart.scale * (distance(first, second) / pinchStart.distance),
          minimumScale,
          maximumScale,
        );

        state.scale = nextScale;
        state.x =
          center.x -
          bounds.left -
          bounds.width / 2 -
          pinchStart.contentX * nextScale;
        state.y =
          center.y -
          bounds.top -
          bounds.height / 2 -
          pinchStart.contentY * nextScale;
        render();
      } else if (pointers.size === 1 && dragStart && state.scale > minimumScale) {
        event.preventDefault();
        state.x = dragStart.x + event.clientX - dragStart.pointerX;
        state.y = dragStart.y + event.clientY - dragStart.pointerY;
        render();
      }
    });

    function releasePointer(event) {
      pointers.delete(event.pointerId);
      pinchStart = null;

      if (pointers.size === 1 && state.scale > minimumScale) {
        const remaining = [...pointers.values()][0];
        dragStart = {
          pointerX: remaining.x,
          pointerY: remaining.y,
          x: state.x,
          y: state.y,
        };
      } else {
        dragStart = null;
        viewport.classList.remove("is-dragging");
      }
    }

    viewport.addEventListener("pointerup", releasePointer);
    viewport.addEventListener("pointercancel", releasePointer);
    viewport.addEventListener("lostpointercapture", releasePointer);

    window.addEventListener("resize", function () {
      render();
    });

    render();
  }

  function enhanceZoomableImages() {
    document
      .querySelectorAll(`.markdown-section a[href$="${marker}"]`)
      .forEach(enhanceImage);
  }

  function start() {
    enhanceZoomableImages();

    if (window.gitbook && window.gitbook.events) {
      window.gitbook.events.bind("page.change", function () {
        window.requestAnimationFrame(enhanceZoomableImages);
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
})();
