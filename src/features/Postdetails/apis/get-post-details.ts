import axios from "axios";
export async function getPostDetails(postId: string): Promise<any> {
    const token = localStorage.getItem('userToken')
    if (!token)
        throw new Error('login forst')

    const { data } = await axios.get(`import.meta.env.VITE_BASE_URL/posts/${postId}`, {
        headers: {
            AUTHORIZATION: `Bearer ${token}`
        }
    })
    return data
}