import { html, TemplateResult } from "lit";
import { Counter } from "./counter";

export function counterTemplate(this: Counter): TemplateResult {
  return html`
    <button @click=${this.onPlusButtonClick}>+</button>
    <button @click=${this.onMinusButtonClick}>-</button>
    <p>${this.count}</p>
  `
}