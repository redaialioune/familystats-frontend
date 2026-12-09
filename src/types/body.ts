export type APIBody =
  UserLoginBody |
  UserRegisterBody |
  MemberPostBody |
  MemberPatchBody |
  MischiefPostBody |
  MischiefPatchBody

// User //
export interface UserLoginBody {
  username?: string;
  email?: string;
  password: string
}

export interface UserRegisterBody {
  username: string;
  email: string;
  password: string;
}

// Member //
export interface MemberPostBody {
  firstName: string;
  familyName: string;
  born: Date;
}

export interface MemberPatchBody {
  firstName?: string;
  familyName?: string;
  born?: Date;
  deduction?: number;
}

// Mischief //
export interface MischiefPostBody {
  comment: string;
  deduction: number;
}

export interface MischiefPatchBody {
  comment: string;
  deduction: number;
}