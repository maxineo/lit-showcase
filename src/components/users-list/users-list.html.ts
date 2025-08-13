import { html, TemplateResult } from "lit";
import { UsersList } from "./users-list";

export function usersListTemplate(this: UsersList): TemplateResult {
  return html`
    <my-input @change=${this.onInputChange}></my-input>
    <my-list .items=${this.users} .toReadable=${this.toReadableUser}></my-list>
  `
}