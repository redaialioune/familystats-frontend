import type { UserLoginBody, UserRegisterBody } from "@core/body";
import type { APIResponse } from "@core/response";
import type { User } from "@core/user";
import { APIFetch } from "./fetch";

export class UserAPI {
  private convert(data: APIResponse<RecvAPIUser>): APIResponse<User> {
    if (data.status == "error") {
      return data;
    }

    return {
      ...data,
      createdAt: new Date(data.createdAt)
    };
  }

  public async get(): Promise<APIResponse<User>> {
    const resp: APIResponse<RecvAPIUser> = await APIFetch.fetch("GET", "/account/me");
    return this.convert(resp);
  }

  public register(data: UserRegisterBody): Promise<APIResponse> {
    return APIFetch.fetch("POST", "/register", data);
  }

  public login(data: UserLoginBody): Promise<APIResponse> {
    return APIFetch.fetch("POST", "/login", data);
  }
}

// received user object from backend
type RecvAPIUser = Omit<User, "createdAt"> & { createdAt: string };