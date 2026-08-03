import type { MemberPostBody } from "@core/body"
import type { APIRespOk } from "@core/response";
import { APIFetch } from "./fetch";

export class MemberAPI {
  public async create(data: MemberPostBody): Promise<MemberPostResp> {
    return APIFetch.fetchStrict("POST", "member", data);
  }
}

type MemberPostResp = APIRespOk<{ id: number }>;