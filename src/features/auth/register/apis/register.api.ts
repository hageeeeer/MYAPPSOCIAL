import axios from "axios"
import type { RegisterSchemaType } from "../scheme/register.scheme"

export async function signUp(values:RegisterSchemaType) {

    const { data } = await axios.post(`${import.meta.env.VITE_BASE_URL}/users/signup`, values)
    return data
}
