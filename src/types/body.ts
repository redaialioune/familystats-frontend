export type APIBody = 
  MemberPostBody | 
  UserLoginBody  | 
  UserRegisterBody

export interface MemberPostBody {
  firstName: string;
  familyName: string;
  born: Date;
}

export interface UserLoginBody {
  username: string;
  password: string
}

export interface UserRegisterBody {
  username: string;
  email: string;
  password: string;
}