import axios from "axios";
import type { NotifyCount, NotifyRes } from "../interfaces/notify.interface";




export async function getNotify(unread = false):Promise<NotifyRes> {

    const { data } = await axios.get(`${import.meta.env.VITE_BASE_URL}/notifications?unread=${unread}&page=1&limit=10`, {
        headers: {
            Authorization: `Bearer ${localStorage.getItem('userToken')}`
        }
    })

    return data
}
export async function getNotifyCount():Promise<NotifyCount> {

    const { data } = await axios.get(`${import.meta.env.VITE_BASE_URL}/notifications/unread-count`, {
        headers: {
            Authorization: `Bearer ${localStorage.getItem('userToken')}`
        }
    })

    return data
}
export async function markNotifyRead(notifyId: string) {

    const { data } = await axios.patch(`${import.meta.env.VITE_BASE_URL}/notifications/${notifyId}/read`, null, {
        headers: {
            Authorization: `Bearer ${localStorage.getItem('userToken')}`
        }
    })

    return data
}
export async function markAllRead() {

    const { data } = await axios.patch(`${import.meta.env.VITE_BASE_URL}/notifications/read-all`, null, {
        headers: {
            Authorization: `Bearer ${localStorage.getItem('userToken')}`
        }
    })

    return data
}
