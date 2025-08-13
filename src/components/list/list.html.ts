import { html, TemplateResult } from "lit";
import { List } from "./list";

export function listTemplate(this: List): TemplateResult {
  return html`
    <ul>
      ${this.items.map(item => html`<li>${this.toReadable(item)}</li>`)}
    </ul>
  `
}