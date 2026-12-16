// Helpers every report kind shares: putting data into a self-contained page. No dependencies.

/** JSON that is safe inside a <script>: `<` and the two line separators are escaped, so a note cannot end the script. */
export function jsonForScript(value) {
  return JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(new RegExp("\\u2028", "g"), "\\u2028")
    .replace(new RegExp("\\u2029", "g"), "\\u2029");
}

/** Replaces every `__NAME__` placeholder of the template in one pass, so a value is never searched for placeholders. */
export function fillTemplate(template, values) {
  return template.replace(/__([A-Z0-9]+)__/g, (whole, name) => (Object.hasOwn(values, name) ? values[name] : whole));
}

/** The HTML text of an error for the page of a report that could not be made. */
export function escapeHtml(text) {
  return String(text).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
}
