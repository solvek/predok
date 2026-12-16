// The report kinds of Predok. A kind is { id, titles, dataSchema, validate(data) -> string[], summary(data, lang) -> string,
// render(data, { lang, mode }) -> html }; `mode: "app"` makes the page of an MCP App that waits for its data from the host,
// any other mode a self-contained file. To add a kind, write its folder next to fan-chart/ and add it to this list.
import { fanChartKind } from "../fan-chart/kind.mjs";

export const REPORT_KINDS = [fanChartKind];

/** The kind with this id, or undefined. */
export function reportKind(id) {
  return REPORT_KINDS.find((kind) => kind.id === id);
}
