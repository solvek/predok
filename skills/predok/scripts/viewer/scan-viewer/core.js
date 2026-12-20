/* The browser core of the scan viewer, shared by Gortach of Imennyk (with its editing on top) and the read-only
   viewer of Predok. Not a module: `scanScript` of core.mjs puts it into a page after the functions of look.mjs
   (hotkeyAction, adjustLook, lookFilter, readLook, turnBox, turnTransform, homeView) and the labels `SCAN_UI`.

   The page follows the DOM contract of core.mjs: `.g-scan` holds `.vp` (data-sw, data-sh, data-share, data-sel)
   with `.vp-in` (the picture `.g-pic`, the svg of polygons `[data-seg]`), `.vp-zoom` buttons `[data-act]`, the
   arrows `a.g-arrow[rel]`; the panel `.g-scan-side` with `.g-side-body` of blocks `[data-blk]`, layer boxes
   `[data-layer]`, `.g-keys-open`, `.g-side-toggle`; the dialog `.g-keys`.

   A page adds its own behaviour through `window.scanViewerExtension(api)`, called on every init (a new scan put in
   place in fullscreen is a new init). It may return `{ onKey(action) → boolean, arrivals: { "#hash": () => block } }`.
   The core does the look, the viewport, the fullscreen, the selection of a segment and its block, ↑ ↓ through
   blocks, ← → to the neighbour scans and the help; what is left (check, edit, doubts…) is the extension's. */
/* global hotkeyAction, adjustLook, lookFilter, readLook, turnBox, turnTransform, homeView, SCAN_UI */
(function () {
  const start = () => {
    const scan = document.querySelector(".g-scan");
    if (!scan || !scan.querySelector(".vp") || scan.dataset.started) return;
    scan.dataset.started = "1";
    const ui = typeof SCAN_UI === "object" && SCAN_UI !== null ? SCAN_UI : {};
    // How the image is shown (filters, turn): kept for the session of the tab, so it stays on the next scan,
    // whether it comes as a new page or in place in fullscreen.
    const LOOK_KEY = "gortach-look";
    const stored = () => {
      try {
        return sessionStorage.getItem(LOOK_KEY);
      } catch {
        return null;
      }
    };
    let look = readLook(stored());
    const keepLook = () => {
      try {
        sessionStorage.setItem(LOOK_KEY, JSON.stringify(look));
      } catch {
        /* no storage: the look lives on this page only */
      }
    };
    // What the scan shown does when the fullscreen goes on or off, and on a hot key; set by init.
    let onFull = () => {},
      observer = null,
      onKey = () => false;
    // In an MCP App the host makes the fullscreen: `window.scanViewerHost.fullscreen(on)` returns true when it did.
    const host = () =>
      (typeof window.scanViewerHost === "object" && window.scanViewerHost) ||
      {};
    const setFull = (on) => {
      scan.classList.toggle("g-full", on);
      document.documentElement.classList.toggle("g-lock", on);
      const button = scan.querySelector('[data-act="full"]');
      if (button) button.setAttribute("aria-pressed", String(on));
      const byHost = host().fullscreen && host().fullscreen(on);
      if (
        !byHost &&
        on &&
        scan.requestFullscreen &&
        !document.fullscreenElement
      )
        scan.requestFullscreen().catch(() => {});
      if (!byHost && !on && document.fullscreenElement)
        document.exitFullscreen().catch(() => {});
      requestAnimationFrame(() => onFull());
    };
    document.addEventListener("fullscreenchange", () => {
      if (
        !document.fullscreenElement &&
        scan.classList.contains("g-full") &&
        !host().fullscreen
      )
        setFull(false);
    });
    // A field to type in: keys there are its own (a check box is not one).
    const FIELD =
      'input:not([type="checkbox"]):not([type="radio"]):not([type="button"]):not([type="submit"]), textarea, select, [contenteditable]';
    document.addEventListener("keydown", (e) => {
      if (e.defaultPrevented || e.isComposing) return;
      const target = e.target instanceof Element ? e.target : null;
      if (target && target.closest(FIELD)) {
        // Esc in an editor of a page closes it; Enter there saves its form (the browser does it).
        const editor = target.closest(".g-edit");
        if (e.key === "Escape" && editor) {
          e.preventDefault();
          editor.open = false;
          target.blur();
        }
        return;
      }
      if (document.querySelector("dialog[open]")) return;
      if (
        e.key === "Escape" &&
        scan.classList.contains("g-full") &&
        !document.fullscreenElement
      ) {
        setFull(false);
        return;
      }
      const act = hotkeyAction(e);
      if (!act) return;
      // Enter on a link, button or summary the keyboard reached keeps its own meaning.
      if (act === "edit" && target && target.closest("a, button, summary"))
        return;
      if (onKey(act)) e.preventDefault();
    });
    // A button clicked with the mouse gives the focus back, so Space and Enter stay hot keys.
    scan.addEventListener("click", (e) => {
      const button =
        e.detail > 0 && e.target instanceof Element
          ? e.target.closest("button, summary, input[type=checkbox]")
          : null;
      if (button) button.blur();
    });
    // Links out of the viewer (a person, the archive): in an MCP App the host opens them.
    scan.addEventListener("click", (e) => {
      const a =
        e.target instanceof Element ? e.target.closest("a[data-out]") : null;
      if (!a || !host().openLink) return;
      e.preventDefault();
      host().openLink(a.href);
    });
    // Another scan. A new page would leave the fullscreen (a browser lets a page go into it only on a click), so in
    // fullscreen the page loads the scan and puts it in place: the element in fullscreen stays, only what is in it
    // and around it changes.
    const go = async (href) => {
      if (!scan.classList.contains("g-full")) {
        location.href = href;
        return;
      }
      let doc = null;
      try {
        const answer = await fetch(href);
        if (answer.ok)
          doc = new DOMParser().parseFromString(
            await answer.text(),
            "text/html",
          );
      } catch {
        doc = null;
      }
      const fresh = doc && doc.querySelector(".g-scan");
      if (!fresh) {
        location.href = href;
        return;
      }
      const collapsed = scan.querySelector(".g-scan-side.g-collapsed") !== null;
      for (const node of [...scan.parentNode.childNodes])
        if (node !== scan) node.remove();
      let before = true;
      for (const node of [...fresh.parentNode.childNodes]) {
        if (node === fresh) {
          before = false;
          continue;
        }
        const copy = document.importNode(node, true);
        if (before) scan.before(copy);
        else scan.parentNode.append(copy);
      }
      scan.classList.remove("img-failed");
      scan.replaceChildren(
        ...[...fresh.childNodes].map((node) => document.importNode(node, true)),
      );
      document.title = doc.title;
      history.pushState(null, "", href);
      init();
      const side = scan.querySelector(".g-scan-side");
      const toggle = scan.querySelector(".g-side-toggle");
      if (collapsed && side && toggle) toggle.click();
      const button = scan.querySelector('[data-act="full"]');
      if (button) button.setAttribute("aria-pressed", "true");
    };
    scan.addEventListener("click", (e) => {
      const a = e.target.closest("a.g-arrow, a[data-jump]");
      if (
        !a ||
        e.button !== 0 ||
        e.ctrlKey ||
        e.metaKey ||
        e.shiftKey ||
        !scan.classList.contains("g-full")
      )
        return;
      e.preventDefault();
      go(a.href);
    });
    // A page put in place by go has its own address: going back loads the page of that address.
    window.addEventListener("popstate", () => location.reload());

    // The picture: deep-zoom tiles are laid out here (they are hidden until loaded, so a failed one shows no broken
    // icon); a failure of the whole picture marks the scan `img-failed`, a part of it `img-partial`.
    const tiles = (pic, sw, sh) => {
      const base = pic.dataset.tiles;
      if (!base || pic.dataset.laid) return;
      pic.dataset.laid = "1";
      const max = Math.ceil(Math.log2(Math.max(sw, sh)));
      const level = Math.min(
        max,
        Math.max(8, Number(pic.dataset.level) || max - 1),
      );
      const f = 2 ** (max - level),
        T = 256;
      let ok = 0,
        bad = 0,
        n = 0;
      const report = (final) => {
        scan.classList.toggle("img-failed", ok === 0 && (bad > 0 || final));
        scan.classList.toggle(
          "img-partial",
          ok > 0 && (bad > 0 || (final && ok < n)),
        );
      };
      setTimeout(() => report(true), 15000);
      for (let c = 0; c * T * f < sw; c++)
        for (let r = 0; r * T * f < sh; r++) {
          const img = new Image();
          n++;
          img.alt = "";
          img.draggable = false;
          img.onload = () => {
            ok++;
            img.classList.add("ok");
            report(false);
          };
          img.onerror = () => {
            bad++;
            img.remove();
            report(false);
          };
          img.style.left = (c * T - (c > 0 ? 1 : 0)) * f + "px";
          img.style.top = (r * T - (r > 0 ? 1 : 0)) * f + "px";
          img.style.transform = "scale(" + f + ")";
          img.src = base + level + "/" + c + "_" + r + ".jpg";
          pic.append(img);
        }
    };

    const init = () => {
      const vp = scan.querySelector(".vp");
      if (!vp) return;
      const side = scan.querySelector(".g-scan-side");
      const body = side.querySelector(".g-side-body");
      const inner = vp.querySelector(".vp-in");
      const sw = +vp.dataset.sw,
        share = +vp.dataset.share || 0.5;
      let scale = 1,
        tx = 0,
        ty = 0,
        touched = false,
        focus = null;
      const sh = +vp.dataset.sh;
      const pic = inner.querySelector(".g-pic");
      if (pic && pic.matches("img"))
        pic.addEventListener("error", () => scan.classList.add("img-failed"));
      if (pic && pic.dataset.tiles) tiles(pic, sw, sh);
      const apply = () => {
        inner.style.transform =
          "translate(" +
          tx +
          "px," +
          ty +
          "px) scale(" +
          scale +
          ") " +
          turnTransform(look.turns, sw, sh);
      };
      const place = (keep) => {
        const wide = look.turns % 2 === 1 ? sh : sw;
        const v = homeView(
          vp.clientWidth,
          vp.clientHeight,
          wide,
          share,
          focus && turnBox(focus, look.turns, sw, sh),
          keep,
        );
        scale = v.scale;
        tx = v.tx;
        ty = v.ty;
        apply();
      };
      const paintLook = () => {
        if (pic) pic.style.filter = lookFilter(look);
      };
      paintLook();
      const zoom = (k, cx, cy) => {
        touched = true;
        const next = Math.min(8, Math.max(0.02, scale * k));
        tx = cx - ((cx - tx) * next) / scale;
        ty = cy - ((cy - ty) * next) / scale;
        scale = next;
        apply();
      };
      const center = (blk) => {
        body.scrollTop =
          blk.offsetTop -
          body.clientHeight / 2 +
          Math.min(blk.offsetHeight, body.clientHeight) / 2;
      };
      const blockOf = (id) => {
        const el = body.querySelector('[data-seg="' + id + '"]');
        return el ? [el, el.closest("[data-blk]")] : [null, null];
      };
      let current = null;
      // how.panel: bring the block to the middle of the panel; how.scan: "home" (default scale) or "keep" (the
      // scale as it is) puts the segment in the middle of the viewport, null leaves it.
      const select = (id, how) => {
        for (const el of scan.querySelectorAll(".sel"))
          el.classList.remove("sel");
        current = id;
        if (!id) return;
        const poly = vp.querySelector('polygon[data-seg="' + id + '"]');
        const [el, blk] = blockOf(id);
        if (poly) poly.classList.add("sel");
        if (el) el.classList.add("sel");
        if (blk) blk.classList.add("sel");
        if (how.panel && blk) center(blk);
        if (poly) {
          const b = poly.getBBox();
          focus = [b.x, b.y, b.width, b.height];
          if (how.scan === "home") {
            touched = false;
            place(null);
          } else if (how.scan === "keep") {
            touched = true;
            place(scale);
          }
        }
        if (vp.dataset.address !== "off") {
          const url = new URL(location.href);
          url.searchParams.set("seg", id);
          url.hash = "";
          history.replaceState(null, "", url);
        }
      };
      let last = null,
        down = null;
      vp.addEventListener("pointerdown", (e) => {
        if (e.target.closest("button, a")) return;
        const poly = e.target.closest("polygon");
        down = [poly ? poly.dataset.seg : null, e.clientX, e.clientY];
        last = [e.clientX, e.clientY];
        vp.setPointerCapture(e.pointerId);
        vp.classList.add("drag");
      });
      vp.addEventListener("pointermove", (e) => {
        if (!last) return;
        touched = true;
        tx += e.clientX - last[0];
        ty += e.clientY - last[1];
        last = [e.clientX, e.clientY];
        apply();
      });
      const stop = (e) => {
        // A click on a segment, not a drag of the scan: the pointer moved less than a few pixels.
        if (
          down &&
          down[0] &&
          e &&
          Math.abs(e.clientX - down[1]) + Math.abs(e.clientY - down[2]) < 5
        )
          select(down[0], { panel: true, scan: null });
        last = null;
        down = null;
        vp.classList.remove("drag");
      };
      vp.addEventListener("pointerup", stop);
      vp.addEventListener("pointercancel", () => stop(null));
      vp.addEventListener(
        "wheel",
        (e) => {
          e.preventDefault();
          const r = vp.getBoundingClientRect();
          // Lines and pages are turned into pixels so that a mouse wheel and a touchpad zoom alike.
          const dy =
            e.deltaY *
            (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? vp.clientHeight : 1);
          zoom(
            Math.exp(-Math.max(-300, Math.min(300, dy)) * 0.002),
            e.clientX - r.left,
            e.clientY - r.top,
          );
        },
        { passive: false },
      );
      onFull = () => {
        if (focus) place(touched ? scale : null);
        else if (!touched) place(null);
      };
      for (const button of vp.querySelectorAll("button[data-act]")) {
        button.addEventListener("click", () => {
          const W = vp.clientWidth,
            H = vp.clientHeight,
            act = button.dataset.act;
          if (act === "in") zoom(1.5, W / 2, H / 2);
          else if (act === "out") zoom(1 / 1.5, W / 2, H / 2);
          else if (act === "full") setFull(!scan.classList.contains("g-full"));
          else {
            touched = false;
            place(null);
          }
        });
      }
      const toggle = side.querySelector(".g-side-toggle");
      if (toggle)
        toggle.addEventListener("click", () => {
          const collapsed = side.classList.toggle("g-collapsed");
          toggle.setAttribute("aria-expanded", String(!collapsed));
          toggle.textContent = collapsed ? ui.blocks || "⟨" : "⟩";
        });
      for (const box of side.querySelectorAll("[data-layer]"))
        box.addEventListener("change", () =>
          vp.classList.toggle("hide-" + box.dataset.layer, !box.checked),
        );
      // A click on a block (not on a link or a field) selects its segment and brings it to the middle of the
      // viewport at the scale as it is.
      body.addEventListener("click", (e) => {
        if (
          e.target.closest(
            "a, button, input, textarea, select, summary, label, form, .g-p, .g-ev, .g-tie",
          )
        )
          return;
        const el = e.target.closest("[data-seg]");
        if (el) select(el.dataset.seg, { panel: false, scan: "keep" });
      });
      const selected = () => body.querySelector("[data-blk].sel");
      const blocks = () => [...body.querySelectorAll("[data-blk]")];
      const goBlock = (b, scanHow) => {
        if (b.dataset.seg) {
          select(b.dataset.seg, { panel: true, scan: scanHow });
          return;
        }
        select(null, {});
        b.classList.add("sel");
        center(b);
        if (vp.dataset.address !== "off") {
          const url = new URL(location.href);
          url.searchParams.delete("seg");
          url.hash = "";
          history.replaceState(null, "", url);
        }
      };
      // Past the first or the last block, the neighbour scan at its last or first block.
      const stepBlock = (by) => {
        const list = blocks();
        const cur = selected();
        const target = cur
          ? list[list.indexOf(cur) + by]
          : by > 0
            ? list[0]
            : list[list.length - 1];
        if (target) {
          goBlock(target, "keep");
          return;
        }
        const a = vp.querySelector(
          by > 0 ? "a.g-arrow[rel=next]" : "a.g-arrow[rel=prev]",
        );
        if (a) go(a.href + (by > 0 ? "#blk-first" : "#blk-last"));
      };
      // The scan turns about the middle of the viewport: the point there stays there.
      const turn = () => {
        const W = vp.clientWidth,
          H = vp.clientHeight,
          odd = look.turns % 2 === 1;
        const at = turnBox(
          [(W / 2 - tx) / scale, (H / 2 - ty) / scale, 0, 0],
          (4 - look.turns) % 4,
          odd ? sh : sw,
          odd ? sw : sh,
        );
        look = adjustLook(look, "turn");
        keepLook();
        const to = turnBox([at[0], at[1], 0, 0], look.turns, sw, sh);
        touched = true;
        tx = W / 2 - to[0] * scale;
        ty = H / 2 - to[1] * scale;
        apply();
      };
      const download = () => {
        if (!pic || !pic.matches("img")) return;
        const a = document.createElement("a");
        a.href = pic.currentSrc || pic.src;
        a.download = "";
        a.target = "_blank";
        a.rel = "noopener";
        document.body.append(a);
        a.click();
        a.remove();
      };
      const keysDialog = scan.querySelector("dialog.g-keys");
      const help = () => {
        if (keysDialog && !keysDialog.open) keysDialog.showModal();
      };
      const helpButton = side.querySelector(".g-keys-open");
      if (helpButton) helpButton.addEventListener("click", help);
      const plain = keysDialog && keysDialog.querySelector("[data-look=plain]");
      if (plain)
        plain.addEventListener("click", () => {
          look = readLook(null);
          keepLook();
          paintLook();
          touched = false;
          place(focus ? scale : null);
        });
      const api = {
        scan,
        vp,
        side,
        body,
        select,
        selected,
        blocks,
        goBlock,
        center,
        go,
        current: () => current,
      };
      const ext =
        typeof window.scanViewerExtension === "function"
          ? window.scanViewerExtension(api) || {}
          : {};
      onKey = (act) => {
        const W = vp.clientWidth,
          H = vp.clientHeight,
          step = Math.min(W, H) / 5;
        if (ext.onKey && ext.onKey(act)) return true;
        switch (act) {
          case "zoom-in":
            zoom(1.5, W / 2, H / 2);
            return true;
          case "zoom-out":
            zoom(1 / 1.5, W / 2, H / 2);
            return true;
          case "pan-up":
            touched = true;
            ty += step;
            apply();
            return true;
          case "pan-down":
            touched = true;
            ty -= step;
            apply();
            return true;
          case "pan-left":
            touched = true;
            tx += step;
            apply();
            return true;
          case "pan-right":
            touched = true;
            tx -= step;
            apply();
            return true;
          case "turn":
            turn();
            return true;
          case "download":
            download();
            return true;
          case "full":
            setFull(!scan.classList.contains("g-full"));
            return true;
          case "prev-scan":
          case "next-scan": {
            const a = vp.querySelector(
              act === "prev-scan"
                ? "a.g-arrow[rel=prev]"
                : "a.g-arrow[rel=next]",
            );
            if (a) a.click();
            return Boolean(a);
          }
          case "prev-block":
            stepBlock(-1);
            return true;
          case "next-block":
            stepBlock(1);
            return true;
          case "help":
            help();
            return true;
          case "invert":
          case "brighter":
          case "darker":
          case "more-contrast":
          case "less-contrast":
            look = adjustLook(look, act);
            keepLook();
            paintLook();
            return true;
          default:
            return false;
        }
      };
      if (observer) observer.disconnect();
      observer = new ResizeObserver(() => {
        if (!touched) place(null);
      });
      observer.observe(vp);
      const arrivals = Object.assign(
        {
          "#blk-first": () => blocks()[0],
          "#blk-last": () => blocks().pop(),
        },
        ext.arrivals || {},
      );
      const arrived = arrivals[location.hash]
        ? arrivals[location.hash]()
        : undefined;
      if (arrived) goBlock(arrived, "home");
      else if (vp.dataset.sel)
        select(vp.dataset.sel, { panel: true, scan: "home" });
      else place(null);
    };
    init();
  };
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", start);
  else start();
  // A page of an MCP App gets its scan later: it calls this after it has put the scan into the page.
  window.scanViewerStart = start;
})();
