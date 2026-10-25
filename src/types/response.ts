export type APIRespOk<T> = {
  status: "ok";
  data: T;
};

export type APIRespError = {
  status: "error";
  error: string;
  message: string;
}

export type APIResponse<T> = APIRespOk<T> | APIRespError;