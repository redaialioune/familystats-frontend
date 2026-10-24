import type { APIBody } from "@core/body";
import type { APIRespError, APIRespOk, APIResponse } from "@core/response";
import { API_URL } from "@utils/constants";

export class APIFetch {
  public static async fetch<T>(method: Method, route: string, data?: APIBody): Promise<APIResponse<T>> {
    const response = await fetch(`${API_URL}${route}`, {
      method: method,
      headers: { 'Content-Type': 'application/json' },
      credentials: "include",
      body: JSON.stringify(data)
    });

    if (!response.ok) {
      const error: APIRespError = await response.json();
      return error;
    }

    if (response.status == 204) {
      return { status: "ok", data: {} } as APIRespOk<any>;
    }

    const resp: APIRespOk<T> = await response.json();
    return resp;
  }

  public static async fetchStrict<T>(method: Method, route: string, data?: APIBody): Promise<APIRespOk<T>> {
    const resp = await APIFetch.fetch<T>(method, route, data);
    if (resp.status == "error") { 
      throw new Error(`[fetchStrict] expected "success" status got "error" instead, info will be down below:\nerror type: ${resp.error}\nerror message: ${resp.message}`);
    }

    return resp;
  }
}

export type Method = "GET" | "POST" | "DELETE" | "PATCH";