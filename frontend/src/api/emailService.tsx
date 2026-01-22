import api from '../lib/HttpInterceptor';

type SendEmailResponse = {
  success: boolean;
  message: string;
};

export const sendEmail = async (
  formData: FormData
): Promise<SendEmailResponse> => {

  const response = await api.post<SendEmailResponse>(
    '/send-email',
    formData
  );

  return response.data;
};
