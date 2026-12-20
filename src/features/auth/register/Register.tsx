import { Button } from 'flowbite-react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import axios from 'axios'
import { toast } from 'react-toastify'
import FieldIcon from '../FieldIcon'
import { signUp } from './apis/register.api'
import { registerSchema, type RegisterSchemaType } from './scheme/register.scheme'

type RegisterComProps = { onLogin: () => void }

export default function RegisterCom({ onLogin }: RegisterComProps) {
  const { handleSubmit, register, formState } = useForm<RegisterSchemaType>({
    resolver: zodResolver(registerSchema),
  })
  const { errors, isSubmitting } = formState

  const onSubmit = async (values: RegisterSchemaType) => {
    try {
      const result = await signUp(values)
      if (typeof result?.message === 'string' && result.message.trim()) {
        toast.success(result.message)
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const responseData = error.response?.data as {
          message?: unknown
          errors?: unknown
        } | undefined
        const responseMessage = typeof responseData?.message === 'string'
          ? responseData.message
          : Array.isArray(responseData?.errors)
            ? responseData.errors.filter((message): message is string => typeof message === 'string').join(' ')
            : responseData?.errors && typeof responseData.errors === 'object'
              ? Object.values(responseData.errors).flat().filter((message): message is string => typeof message === 'string').join(' ')
              : ''

        if (responseMessage.trim()) toast.error(responseMessage)
      }
    }
  }

  const validationMessage = Object.values(errors)[0]?.message

  return (
    <>
      <div className="auth-heading">
        <h2>Create your Route Posts account</h2>
        <p>Join your friends and the world around you.</p>
      </div>

      <form className="auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <label className="input-wrap">
          <FieldIcon kind="user" />
          <input type="text" autoComplete="name" placeholder="Name" {...register('name')} />
        </label>
        <label className="input-wrap">
          <FieldIcon kind="user" />
          <input type="email" autoComplete="email" placeholder="Email address" {...register('email')} />
        </label>
        <label className="input-wrap">
          <FieldIcon kind="key" />
          <input type="password" autoComplete="new-password" placeholder="Password" {...register('password')} />
        </label>
        <label className="input-wrap">
          <FieldIcon kind="key" />
          <input type="password" autoComplete="new-password" placeholder="Re-enter password" {...register('rePassword')} />
        </label>
        <div className="registration-row">
          <label className="input-wrap">
            <FieldIcon kind="gender" />
            <select aria-label="Gender" defaultValue="" {...register('gender')}>
              <option value="" disabled>Gender</option>
              <option value="female">Female</option>
              <option value="male">Male</option>
            </select>
          </label>
          <label className="input-wrap birthday-field">
            <FieldIcon kind="calendar" />
            <input type="date" aria-label="Birthday" autoComplete="bday" {...register('dateOfBirth')} />
          </label>
        </div>

        {validationMessage && <p className="form-notice form-error" role="alert">{validationMessage}</p>}
        <Button type="submit" className="auth-submit" disabled={isSubmitting}>
          {isSubmitting ? 'Creating account…' : 'Create Account'}
        </Button>
      </form>

      <div className="auth-footer">
        <button type="button" onClick={onLogin}>Already have an account? Log in</button>
      </div>
    </>
  )
}
