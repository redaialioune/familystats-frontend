import type { MemberPostBody } from "@core/body";
import type { Member } from "@core/member";
import { APIFetch } from "./fetch";
import type { APIResponse } from "@core/response";

export class MemberAPI {
  private convert(data: RecvAPIMember): Member {
    return {
      ...data,
      born: new Date(data.born),
      createdAt: new Date(data.createdAt)
    };
  }

  public async create(data: MemberPostBody): Promise<Member> {
    const resp: RecvAPIMember = await APIFetch.fetchStrict("POST", "/member", data);
    return this.convert(resp);
  }

  public async delete(id: number): Promise<APIResponse<void>> {
    return APIFetch.fetchStrict("DELETE", `/member/${id}`);
  }

  public async getAll(): Promise<Member[]> {
    const resp: RecvAPIMember[] = await APIFetch.fetchStrict("GET", "/member/all");
    const data: Member[] = [];
    for (const member of resp) {
      data.push(this.convert(member));
    }

    return data;
  }
}

// received member object from backend
type RecvAPIMember = Omit<Member, "born" | "createdAt"> & { born: string, createdAt: string };