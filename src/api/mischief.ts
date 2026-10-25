import type { MischiefPatchBody, MischiefPostBody } from "@core/body";
import type { APIResponse } from "@core/response";
import type { Mischief } from "@core/mischief";
import { APIFetch } from "./fetch";

export class MischiefAPI {
  private convert(data: RecvAPIMischief): Mischief {
    return {
      ...data,
      createdAt: new Date(data.createdAt)
    };
  }

  public async getAll(memberId: number): Promise<APIResponse<Mischief[]>> {
    const resp = await APIFetch.fetch<RecvAPIMischief[]>("GET", `/mischief/${memberId}`);
    if (resp.status == "error") {
      return resp;
    }

    const res: Mischief[] = [];
    for (const element of resp.data) {
      res.push(this.convert(element));
    }

    return { status: "ok", data: res };
  }
  
  public async delete(memberId: number, mischiefId: number): Promise<APIResponse<unknown>> {
    return APIFetch.fetchStrict("DELETE", `/mischief/${memberId}/${mischiefId}`);
  }

  public async patch(memberId: number, mischiefId: number, data: MischiefPatchBody): Promise<APIResponse<unknown>> {
    return APIFetch.fetchStrict("PATCH", `/mischief/${memberId}/${mischiefId}`, data);
  }

	public async create(memberId: number, data: MischiefPostBody): Promise<APIResponse<unknown>> {
		return APIFetch.fetchStrict("POST", `/mischief/${memberId}`, data);
	}
}

export type RecvAPIMischief = Omit<Mischief, "createdAt"> & { createdAt: string };