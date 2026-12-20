
import { jwtDecode } from "jwt-decode";


type decodeToken = {
    user: string
}

export function DecodeFun() {
    const token = localStorage.getItem('userToken')
    const decoded: decodeToken = jwtDecode(token!);
    return decoded.user
}