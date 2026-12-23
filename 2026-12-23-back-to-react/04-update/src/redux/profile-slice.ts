import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type Post from "../models/Post";

// describe the data inside this slice
interface ProfileState {
    profile: Post[]
}

// initial state, how redux treats the data before anyone dispatch anythers to it
const initialState: ProfileState = {
    profile: []
}

const profileSlice = createSlice({
    name: 'profile',
    initialState,
    reducers: {
        populate: (state, action: PayloadAction<Post[]>) => {
            state.profile = action.payload
        },
        deletePost: (state, action: PayloadAction<{postId: string}>) => {
            state.profile = state.profile.filter(post => post.id !== action.payload.postId)
        },
        createPost: (state, action: PayloadAction<Post>) => {
            state.profile = [action.payload, ...state.profile]
        },
        updatePost: (state, action: PayloadAction<Post>) => {
            const index = state.profile.findIndex(post => post.id = action.payload.id)
            if (index > -1) state.profile[index] = action.payload
        },
    }
})

export const { populate, deletePost, createPost, updatePost } = profileSlice.actions 

export default profileSlice.reducer