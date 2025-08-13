import { LitElement, TemplateResult } from "lit";
import { listTemplate } from "./list.html";
import { customElement, property } from "lit/decorators.js";
import { listStyles } from "./list.css";

type Item = Record<string, unknown>;

@customElement('my-list')
export class List extends LitElement {

  @property({type: Array})
  public accessor items: readonly Item[] = [];

  @property()
  public accessor toReadable: (item: any) => string;

  public static readonly styles = listStyles;

  protected render(): TemplateResult {
    return listTemplate.call(this);
  }
}