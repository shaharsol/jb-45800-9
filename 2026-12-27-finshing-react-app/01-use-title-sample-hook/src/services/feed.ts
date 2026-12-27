import axios from "axios"
import type Post from "../models/Post"

export async function getFeed(jwt: string): Promise<Post[]> {
    const { data } = await axios<Post[]>(`${import.meta.env.VITE_WEB_SERVER}/feed`, {
        headers: {
            'Authorization': `Bearer ${jwt}`
        }
    })
    return data
}