import axios from "axios"
import type Post from "../models/Post"
import type Draft from "../models/Draft"

export async function getProfile(jwt: string): Promise<Post[]> {
    const { data } = await axios<Post[]>(`${import.meta.env.VITE_WEB_SERVER}/profile`, {
        headers: {
            'Authorization': `Bearer ${jwt}`
        }
    })
    return data
}

export async function deletePost(jwt: string, postId: string): Promise<void> {
    await axios.delete(`${import.meta.env.VITE_WEB_SERVER}/profile/${postId}`, {
        headers: {
            'Authorization': `Bearer ${jwt}`
        }
    })
}

export async function createPost(jwt: string, draft: Draft): Promise<Post> {
    const { data } = await axios.post(`${import.meta.env.VITE_WEB_SERVER}/profile/`, draft, {
        headers: {
            'Authorization': `Bearer ${jwt}`
        }
    })
    return data
}

export async function updatePost(jwt: string, postId: string, draft: Draft): Promise<Post> {
    const { data } = await axios.patch(`${import.meta.env.VITE_WEB_SERVER}/profile/${postId}`, draft, {
        headers: {
            'Authorization': `Bearer ${jwt}`
        }
    })
    return data
}