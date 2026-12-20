import { z } from 'zod'

const passwordPattern =/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/

const birthdaySchema = z.string().refine((value) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const birth = new Date(value).getFullYear()
  const date = new Date().getFullYear()
  return date-birth > 10
}, 'Enter a valid birthday before today.')

export const registerSchema = z.object({
  name: z.string().nonempty('this field is Required').trim().min(2, 'Name must be at least 2 characters.'),
  email: z.string().nonempty('this field is Required').trim().email('Enter a valid email address.'),
  password: z.string().nonempty('this field is Required').regex(passwordPattern, 'Use at least 8 characters with uppercase, lowercase, number, and symbol.'),
  rePassword: z.string().nonempty('this field is Required').min(1, 'Please re-enter your password.'),
  gender: z.enum(['male', 'female']),
  dateOfBirth: birthdaySchema,
}).refine((values) => values.password === values.rePassword, {
  message: 'Passwords do not match.',
  path: ['rePassword'],
})

export type RegisterSchemaType = z.infer<typeof registerSchema>
