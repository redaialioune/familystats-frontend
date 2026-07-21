// USER OBJECT //
export interface User {
  username: string;
}

// SIGN IN SERVER RESPONSE //
export interface SignInServerResponseOK {
  status: "ok"
};

export interface SignInServerResponseError {
  status: "error";
  message: string;
};

export type SignInServerResponse = SignInServerResponseError | SignInServerResponseOK;