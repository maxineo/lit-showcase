import { LitElement, TemplateResult } from "lit";
import { usersListTemplate } from "./users-list.html";
import { users } from "./users";
import { customElement, state } from "lit/decorators.js";
import { InputChangeEvent } from "../input";

@customElement('users-list')
export class UsersList extends LitElement {

  @state()
  protected accessor users = users;

  protected render(): TemplateResult {
    return usersListTemplate.call(this);
  }

  protected onInputChange(event: InputChangeEvent): void {
    const searchFilterValue = event.detail.value.toLowerCase();
    this.users = users.filter(user => user.name.toLowerCase().includes(searchFilterValue))
  }

  protected toReadableUser(item: typeof users[0]): string {
    return item.name;
  }
}