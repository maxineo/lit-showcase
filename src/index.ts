import { html, LitElement, TemplateResult } from "lit";
import { customElement } from "lit/decorators.js";
import './components';

@customElement('my-root')
export class RootComponent extends LitElement {

  protected render(): TemplateResult {
    return html`
      <h2>Counter</h2>
      <my-counter></my-counter>
      <h2>Users list</h2>
      <users-list></users-list>
    `
  }
}