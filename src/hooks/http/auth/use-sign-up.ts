import { useMutation } from '@tanstack/react-query'
import { type SignUpRequest, signUp } from '@/http/auth/sign-up'
import { handleHttpError } from '../_errors/handle-http-error'

export function useSignUp() {
  return useMutation({
    mutationFn: (payload: SignUpRequest) => signUp(payload),
    onError: handleHttpError,
  })
}
