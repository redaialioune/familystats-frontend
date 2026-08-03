import type { MemberPostBody } from "@core/body";
import type { APIRespOk } from "@core/response";
import { APIFetch } from "./fetch";
import type { Member } from "@core/member";

export class MemberAPI {
  public async create(data: MemberPostBody): Promise<MemberPostResp> {
    return APIFetch.fetchStrict("POST", "/member", data);
  }

  public async getAll(): Promise<Member[]> {
    return APIFetch.fetchStrict("GET", "/member/all");
  }
}

type MemberPostResp = APIRespOk<{ id: number }>;