import axios from "axios";
import type { FeedRes } from "../../interfaces/feed.interface";



export async function getFeed(): Promise<FeedRes> {

    const token = localStorage.getItem('userToken')
    if (!token)
        throw new Error('login forst')

    const { data } = await axios.get(`${import.meta.env.VITE_BASE_URL}/posts`, {
        headers: {
            AUTHORIZATION: `Bearer ${token}`
        }
    })

    return data
}