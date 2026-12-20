import axios from "axios"




export async function postLike(id: string): Promise<any> {

    const token = localStorage.getItem('userToken')
    if (!token)
        throw new Error('login forst')

    const { data } = await axios.put(`${import.meta.env.VITE_BASE_URL}/posts/${id}/like`, null, {
        headers: {
            AUTHORIZATION: `Bearer ${token}`
        }
    })

    return data
}