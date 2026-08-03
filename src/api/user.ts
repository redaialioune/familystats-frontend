import type { UserLoginBody, UserRegisterBody } from "@core/body";
import type { APIResponse } from "@core/response";
import type { User } from "@core/user";
import { APIFetch } from "./fetch";

export class UserAPI {
  public get(): Promise<APIResponse<User>> {
    return APIFetch.fetch("GET", "/account/me");
  }

  public register(data: UserRegisterBody): Promise<APIResponse> {
    return APIFetch.fetch("POST", "/register", data);
  }

  public login(data: UserLoginBody): Promise<APIResponse> {
    return APIFetch.fetch("POST", "/login", data);
  }
}