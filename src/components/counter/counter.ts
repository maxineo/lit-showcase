import { LitElement, TemplateResult } from "lit";
import { customElement, state } from "lit/decorators.js";
import { counterTemplate } from "./counter.html";

@customElement('my-counter')
export class Counter extends LitElement {

  @state()
  protected accessor count = 0;

  protected render(): TemplateResult {
    return counterTemplate.call(this);
  }

  protected onPlusButtonClick(): void {
    this.count++;
  }

  protected onMinusButtonClick(): void {
    this.count--;
  }
}