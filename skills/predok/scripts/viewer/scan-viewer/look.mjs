// The look and the moves of a scan in a viewer: the hot keys (as in the viewer of FamilySearch, and keys for the
// blocks), brightness, contrast, inversion, a turn by quarters and where the viewport stands. Taken from Gortach of
// Imennyk (src/gortach/scan-hotkeys.ts, scan-page.ts), so that Gortach and the read-only viewer of Predok behave alike.
//
// Pure functions that also run in the browser: the viewer puts their source into its page, so each of them uses
// nothing outside itself (no imports, no names of this module). Keep it so.

/**
 * The action of a key press, or null. Letters are read by the physical key (`code`), so the keys work in any
 * keyboard layout; `?` is read by what it types, since its key differs by layout. A viewer does what it can and
 * leaves the rest (the read-only viewer has no `check`, `edit` or doubts).
 */
export function hotkeyAction(e) {
  if (e.altKey) return null;
  const ctrl = e.ctrlKey || e.metaKey;
  if (ctrl) {
    if (e.code === "Slash" && !e.shiftKey) return "invert";
    if (e.code === "ArrowLeft" && !e.shiftKey) return "prev-doubt";
    if (e.code === "ArrowRight" && !e.shiftKey) return "next-doubt";
    if (e.code === "KeyK") return e.shiftKey ? "more-contrast" : "brighter";
    if (e.code === "KeyJ") return e.shiftKey ? "less-contrast" : "darker";
    return null;
  }
  if (e.key === "?") return "help";
  if (e.shiftKey) {
    switch (e.code) {
      case "KeyR":
        return "turn";
      case "KeyD":
        return "download";
      case "ArrowUp":
        return "pan-up";
      case "ArrowDown":
        return "pan-down";
      case "ArrowLeft":
        return "pan-left";
      case "ArrowRight":
        return "pan-right";
      case "Equal":
        return "zoom-in";
      // «?» on the US layout, where the key is read before the layout gives «?».
      case "Slash":
        return "help";
      default:
        return null;
    }
  }
  switch (e.code) {
    case "Equal":
    case "NumpadAdd":
      return "zoom-in";
    case "Minus":
    case "NumpadSubtract":
      return "zoom-out";
    case "ArrowLeft":
      return "prev-scan";
    case "ArrowRight":
      return "next-scan";
    case "ArrowUp":
      return "prev-block";
    case "ArrowDown":
      return "next-block";
    case "Space":
      return "check";
    case "Enter":
    case "NumpadEnter":
      return "edit";
    case "KeyF":
      return "full";
    default:
      return null;
  }
}

/** The image as it is. */
export const PLAIN_LOOK = Object.freeze({
  invert: false,
  brightness: 1,
  contrast: 1,
  turns: 0,
});

/**
 * The look after an action: brightness and contrast by steps of 0.1 between 0.2 and 3, inversion on and off, a
 * quarter turn clockwise. Other actions leave the look as it is.
 */
export function adjustLook(look, action) {
  const by =
    action === "brighter" || action === "more-contrast"
      ? 0.1
      : action === "darker" || action === "less-contrast"
        ? -0.1
        : 0;
  const part =
    action === "brighter" || action === "darker" ? "brightness" : "contrast";
  if (by !== 0) {
    const level = Math.min(
      3,
      Math.max(0.2, Math.round((look[part] + by) * 10) / 10),
    );
    return part === "brightness"
      ? { ...look, brightness: level }
      : { ...look, contrast: level };
  }
  if (action === "invert") return { ...look, invert: !look.invert };
  if (action === "turn") return { ...look, turns: (look.turns + 1) % 4 };
  return look;
}

/** The CSS filter of the image for a look; empty for the image as it is. */
export function lookFilter(look) {
  const parts = [];
  if (look.invert) parts.push("invert(1)");
  if (look.brightness !== 1) parts.push(`brightness(${look.brightness})`);
  if (look.contrast !== 1) parts.push(`contrast(${look.contrast})`);
  return parts.join(" ");
}

/** A look kept as text (in the storage of the browser session), or the plain look when the text is not one. */
export function readLook(text) {
  const plain = { invert: false, brightness: 1, contrast: 1, turns: 0 };
  if (text === null || text === undefined) return plain;
  let value;
  try {
    value = JSON.parse(text);
  } catch {
    return plain;
  }
  if (typeof value !== "object" || value === null) return plain;
  const { invert, brightness, contrast, turns } = value;
  if (
    typeof invert !== "boolean" ||
    typeof brightness !== "number" ||
    typeof contrast !== "number"
  )
    return plain;
  if (brightness < 0.2 || brightness > 3 || contrast < 0.2 || contrast > 3)
    return plain;
  if (turns !== 0 && turns !== 1 && turns !== 2 && turns !== 3) return plain;
  return { invert, brightness, contrast, turns };
}

/**
 * A box (x, y, w, h) of a scan `width` × `height` in the frame of the scan turned clockwise by `turns` quarters,
 * whose top left corner is the top left corner of the turned scan. A box of size 0 is a point. The way back is
 * `turns` = (4 − turns) % 4 over the turned size.
 */
export function turnBox(box, turns, width, height) {
  const [x, y, w, h] = box;
  switch (((turns % 4) + 4) % 4) {
    case 1:
      return [height - y - h, x, h, w];
    case 2:
      return [width - x - w, height - y - h, w, h];
    case 3:
      return [y, width - x - w, h, w];
    default:
      return [x, y, w, h];
  }
}

/** The CSS transform that turns a scan `width` × `height` as `turnBox` does; empty for no turn. */
export function turnTransform(turns, width, height) {
  switch (((turns % 4) + 4) % 4) {
    case 1:
      return `translate(${height}px,0px) rotate(90deg)`;
    case 2:
      return `translate(${width}px,${height}px) rotate(180deg)`;
    case 3:
      return `translate(0px,${width}px) rotate(270deg)`;
    default:
      return "";
  }
}

/**
 * Where the viewport (`width` × `height`) stands: without a box, `share` of the width of the scan from its top left
 * corner (a hand is read without zooming at 0.5); with a box (x, y, w, h in pixels of the scan), the box in the
 * centre at the scale `keep` (the default one when null), or smaller when the box does not fit.
 */
export function homeView(width, height, scanWidth, share, box, keep) {
  const typical = width / (scanWidth * share);
  if (box === null || box === undefined)
    return { scale: typical, tx: 0, ty: 0 };
  const [x, y, w, h] = box;
  let scale = keep ?? typical;
  if (w * scale > width * 0.9 || h * scale > height * 0.9)
    scale = Math.min((width * 0.9) / w, (height * 0.9) / h);
  return {
    scale,
    tx: width / 2 - (x + w / 2) * scale,
    ty: height / 2 - (y + h / 2) * scale,
  };
}
