import axios from "axios";



export async function deletePost(id: string): Promise<any> {

    const token = localStorage.getItem('userToken')
    if (!token)
        throw new Error('')

    return await axios.delete(`${import.meta.env.VITE_BASE_URL}/posts/${id}`, {
        headers: {
            AUTHORIZATION: `Bearer ${token}`
        }
    })
}