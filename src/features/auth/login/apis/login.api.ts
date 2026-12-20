import axios from "axios"
import type { LoginSchemaType } from "../scheme/login.scheme"

export async function signIn(values: LoginSchemaType) {
  const { data } = await axios.post(`${import.meta.env.VITE_BASE_URL}/users/signin`, values)
  return data
}
