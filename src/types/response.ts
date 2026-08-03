export type APIRespOk<T> = T & {
  status: "ok";
};

export type APIRespError = {
  status: "error";
  error: string;
  message: string;
}

export type APIResponse<T = Record<string, unknown>> = APIRespOk<T> | APIRespError;