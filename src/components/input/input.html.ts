import { html, TemplateResult } from "lit";
import { Input } from "./input";

export function inputTemplate(this: Input): TemplateResult {
  return html`
    <input type="text" id="input" @input=${this.onChange} />
  `
}