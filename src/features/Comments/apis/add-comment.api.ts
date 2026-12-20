import axios from "axios";


export async function addComment({id,formData}:{id:string,formData:FormData}) {

    const token = localStorage.getItem('userToken')
    if (!token)
        throw new Error('')

    return await axios.post(`${import.meta.env.VITE_BASE_URL}/posts/${id}/comments`, formData, {
        headers: {
            AUTHORIZATION: `Bearer ${token}`
        }
    })
}