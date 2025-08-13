import { LitElement, PropertyValues, TemplateResult } from "lit";
import { inputTemplate } from "./input.html";
import { customElement, query } from "lit/decorators.js";

type InputChangeDetail = Readonly<{
  value: string;
}>

export type InputChangeEvent = CustomEvent<InputChangeDetail>;

@customElement('my-input')
export class Input extends LitElement {

  @query('#input')
  private inputElement: HTMLInputElement;

  protected render(): TemplateResult {
    return inputTemplate.call(this);
  }

  protected onChange(): void {
    const options = {
      detail: {
        value: this.inputElement.value,
      },
      bubbles: true,
      composed: true
    };
    this.dispatchEvent(new CustomEvent<InputChangeDetail>('change', options));
  }
}