import axios from "axios";
import type { ProfileRes } from "../interface/profile.interface";


export async function getProfile(userId:string):Promise<ProfileRes> {
    const token = localStorage.getItem('userToken')
    const {data}= await axios.get(`${import.meta.env.VITE_BASE_URL}/users/${userId}/profile`,{
        headers:{
            'Authorization':`Bearer ${token}`
        }
    })

    return data
}