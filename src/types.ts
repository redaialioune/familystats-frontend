// USER OBJECT //
export interface User {
  id: number,
  username: string;
  email: string;
  photo: string | null;
  createdAt: Date;
};

// SIGN IN SERVER RESPONSE //
export interface SignInServerResponseOK {
  status: "ok"
};

export interface SignInServerResponseError {
  status: "error";
  message: string;
};

export type SignInServerResponse = SignInServerResponseError | SignInServerResponseOK;