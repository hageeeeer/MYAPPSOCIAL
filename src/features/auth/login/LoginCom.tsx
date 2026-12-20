import { useContext, useState, type FormEvent } from 'react'
import { Button } from 'flowbite-react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import axios from 'axios'
import { toast } from 'react-toastify'
import FieldIcon from '../FieldIcon'
import { signIn } from './apis/login.api'
import { loginSchema, type LoginSchemaType } from './scheme/login.scheme'
import { authContext } from '../../../context/AuthContext'
import { useNavigate } from 'react-router-dom'

type LoginComProps = {
  mode: 'login' | 'reset'
  onForgotPassword: () => void
  onBackToLogin: () => void
}

export default function LoginCom({ mode, onForgotPassword, onBackToLogin }: LoginComProps) {
  const [resetNotice, setResetNotice] = useState('')

  const navigate = useNavigate()

  const context = useContext(authContext)
  if(!context)
    throw new Error('children not provided') 

  const {setToken,setUser} = context

  const { handleSubmit, register, formState } = useForm<LoginSchemaType>({
    resolver: zodResolver(loginSchema),
  })
  const { errors, isSubmitting } = formState
  const isReset = mode === 'reset'

  const onSubmit = async (values: LoginSchemaType) => {
    try {
      const result = await signIn(values)
      
      if (typeof result?.message === 'string' && result.message.trim()) {
        toast.success(result.message)
        localStorage.setItem('userToken',result.data.token)
        localStorage.setItem('userData',JSON.stringify(result.data.user))
        setToken(result.data.token);
        setUser(result.data.user);
        navigate('/feed')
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

  const handleResetSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setResetNotice('Password reset is not connected in this demo yet.')
  }
  const validationMessage = Object.values(errors)[0]?.message

  return (
    <>
      <div className="auth-heading">
        <h2>{isReset ? 'Reset your password' : 'Log in to Route Posts'}</h2>
        <p>{isReset ? 'Enter your email and we’ll send you a reset link.' : 'Log in and continue your social journey.'}</p>
      </div>

      {isReset ? (
        <form className="auth-form" onSubmit={handleResetSubmit}>
          <label className="input-wrap">
            <FieldIcon kind="user" />
            <input type="email" name="email" autoComplete="email" placeholder="Email address" required />
          </label>
          <Button type="submit" className="auth-submit">Send reset link</Button>
          {resetNotice && <p className="form-notice" role="status">{resetNotice}</p>}
        </form>
      ) : (
        <form className="auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
          <label className="input-wrap">
            <FieldIcon kind="user" />
            <input type="text" autoComplete="username" placeholder="Email or username" {...register('login')} />
          </label>
          <label className="input-wrap">
            <FieldIcon kind="key" />
            <input type="password" autoComplete="current-password" placeholder="Password" {...register('password')} />
          </label>
          {validationMessage && <p className="form-notice form-error" role="alert">{validationMessage}</p>}
          <Button type="submit" className="auth-submit" disabled={isSubmitting}>
            {isSubmitting ? 'Logging in…' : 'Log In'}
          </Button>
        </form>
      )}

      <div className="auth-footer">
        {isReset
          ? <button type="button" onClick={onBackToLogin}>Back to login</button>
          : <button type="button" onClick={onForgotPassword}>Forgot password?</button>}
      </div>
    </>
  )
}
