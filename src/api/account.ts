import { APIFetch } from "./fetch";

export class AccountAPI {
  public logout() {
    return APIFetch.fetch("POST", "/account/logout");
  }

  public delete() {
    return APIFetch.fetch("DELETE", "/account");
  }
}