import type { APIResponse } from "@core/response";
import type { User } from "@core/user";
import { APIFetch } from "./fetch";

export class UserAPI {
  private convert(resp: APIResponse<RecvAPIUser>): APIResponse<User> {
    if (resp.status == "error") {
      return resp;
    }

    return {
      status: "ok",
      data: {
        ...resp.data,
        createdAt: new Date(resp.data.createdAt)
      }
    };
  }

  public async get(): Promise<APIResponse<User>> {
    const resp: APIResponse<RecvAPIUser> = await APIFetch.fetch("GET", "/account/me");
    return this.convert(resp);
  }
}

// received user object from backend
type RecvAPIUser = Omit<User, "createdAt"> & { createdAt: string };