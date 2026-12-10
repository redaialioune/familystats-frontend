import type { AuthLoginBody, AuthRegisterBody } from "@core/body";
import type { APIResponse } from "@core/response";
import { APIFetch } from "./fetch";

export class AuthenticationAPI {
  public refresh(): Promise<APIResponse<unknown>> {
    return APIFetch.fetch("POST", "/auth/refresh");
  }

  public register(data: AuthRegisterBody): Promise<APIResponse<unknown>> {
    return APIFetch.fetch("POST", "/auth/register", data);
  }

  public login(data: AuthLoginBody): Promise<APIResponse<unknown>> {
    return APIFetch.fetch("POST", "/auth/login", data);
  }
}