type ApiErrorResponse = {
  error?: string;
  message?: string;
};

export const CatchError = (error: unknown): string => {

  if (typeof error === 'object' && error !== null) {

    const err = error as {
      message?: string;
      response?: {
        data?: ApiErrorResponse;
      };
    };

    return (
      err.response?.data?.error ||
      err.response?.data?.message ||
      err.message ||
      'Something went wrong'
    );
  }

  if (error instanceof Error) {
    return error.message;
  }

  return 'Something went wrong';
};
