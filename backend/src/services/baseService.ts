export class ServiceError extends Error {
  public readonly code: string;
  public readonly status: number;
  public readonly details?: unknown;

  constructor(args: {
    code: string;
    message: string;
    status?: number;
    details?: unknown;
  }) {
    super(args.message);
    this.name = "ServiceError";
    this.code = args.code;
    this.status = args.status ?? 400;
    this.details = args.details;
  }
}

export abstract class BaseService {
  protected error(args: {
    code: string;
    status: number;
    message: string;
    details?: unknown;
  }): ServiceError {
    return new ServiceError(args);
  }

  protected notFound(message: string, details?: unknown): ServiceError {
    return this.error({ code: "NOT_FOUND", status: 404, message, details });
  }

  protected badRequest(message: string, details?: unknown): ServiceError {
    return this.error({ code: "BAD_REQUEST", status: 400, message, details });
  }

  protected internalError(message: string, details?: unknown): ServiceError {
    return this.error({
      code: "INTERNAL_ERROR",
      status: 500,
      message,
      details,
    });
  }
}
