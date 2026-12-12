import { AccountAPI } from "./account";
import { AuthenticationAPI } from "./auth";
import { MemberAPI } from "./member";
import { MischiefAPI } from "./mischief";
import { UserAPI } from "./user";

export class API {
  public static members: MemberAPI = new MemberAPI();
  public static user: UserAPI = new UserAPI();
  public static authentication: AuthenticationAPI = new AuthenticationAPI();
  public static mischief: MischiefAPI = new MischiefAPI();
  public static account: AccountAPI = new AccountAPI();
}