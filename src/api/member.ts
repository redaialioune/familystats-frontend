import type { MemberPostRequest } from "@core/member";
import type { APIRespError, APIRespOk } from "@core/response";
import { API_URL } from "@utils/constants";

// axios has too much clutter
export class MemberAPI {
  public async create(data: MemberPostRequest): Promise<MemberPostResp> {
    const response = await fetch(`${API_URL}/member`, {
      method: "POST",
      headers: { 'Content-Type': 'application/json' },
      credentials: "include",
      body: JSON.stringify(data)
    });

    // this means the application is at fault not the user
    if (!response.ok) {
      const error: APIRespError = await response.json();
      throw new Error(error.message);
    }

    const resp = await response.json();
    return resp;
  }
}

type MemberPostResp = APIRespOk<{ id: number }>;