import { MemberAPI } from "./member";
import { UserAPI } from "./user";

export class API {
  public static members: MemberAPI = new MemberAPI();
  public static user: UserAPI = new UserAPI();
}