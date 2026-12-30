import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type Post from "../models/Post";
import type PostComment from "../models/Comment";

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
        reset: (state) => {
            state.profile = initialState.profile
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
        newComment: (state, action: PayloadAction<PostComment>) => {
            const post = state.profile.find(post => post.id = action.payload.postId)
            post?.comments.push(action.payload)
        },

    }
})

export const { populate, deletePost, createPost, updatePost, newComment, reset } = profileSlice.actions 

export default profileSlice.reducer