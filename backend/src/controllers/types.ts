export type ApiOk<T> = {
  ok: true;
  data: T;
};

export type ApiOkWithMeta<T, M extends Record<string, unknown>> = ApiOk<T> & {
  meta: M;
};

export type ApiErrorBody = {
  ok: false;
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
};
