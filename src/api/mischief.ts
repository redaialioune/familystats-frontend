import type { MischiefPostBody } from "@core/body";
import type { APIResponse } from "@core/response";
import { APIFetch } from "./fetch";

export class MischiefAPI {
	public async create(memberId: number, data: MischiefPostBody): Promise<APIResponse<any>> {
		return APIFetch.fetchStrict("POST", `/mischief/${memberId}`, data);
	}
}