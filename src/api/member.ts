import type { MemberPatchBody, MemberPostBody } from "@core/body";
import type { Member } from "@core/member";
import type {APIResponse } from "@core/response";
import { APIFetch } from "./fetch";

export class MemberAPI {
  private convert(data: RecvAPIMember): Member {
    return {
      ...data,
      born: new Date(data.born),
      createdAt: new Date(data.createdAt)
    };
  }

  public async create(data: MemberPostBody): Promise<Member> {
    const resp = await APIFetch.fetchStrict<RecvAPIMember>("POST", "/member", data);
    return this.convert(resp.data);
  }

  public async get(id: number): Promise<APIResponse<Member>> {
    const resp = await APIFetch.fetch<RecvAPIMember>("GET", `/member/${id}`);
    if (resp.status === "ok") {
      return { status: "ok", data: this.convert(resp.data) };
    }

    return resp;
  }

  public async delete(id: number): Promise<APIResponse<unknown>> {
    return APIFetch.fetch("DELETE", `/member/${id}`);
  }

  public async patch(id: number, data: MemberPatchBody): Promise<APIResponse<unknown>> {
    return APIFetch.fetch("PATCH", `/member/${id}`, data);
  }

  public async getAll(): Promise<Member[]> {
    const resp = await APIFetch.fetch<RecvAPIMember[]>("GET", "/member/all");
    if (resp.status == "error") {
      return [];
    }
    
    const members: Member[] = [];
    for (const member of resp.data) {
      members.push(this.convert(member));
    }

    return members;
  }
}

// received member object from backend
type RecvAPIMember = Omit<Member, "born" | "createdAt"> & { born: string, createdAt: string };