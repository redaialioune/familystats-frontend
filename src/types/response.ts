export interface SignInServerResponseOK {
  status: "ok"
};

export interface SignInServerResponseError {
  status: "error";
  message: string;
};

export type SignInServerResponse = SignInServerResponseError | SignInServerResponseOK;