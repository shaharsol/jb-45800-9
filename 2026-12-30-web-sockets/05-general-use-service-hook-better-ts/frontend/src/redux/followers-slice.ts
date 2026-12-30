import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type User from "../models/User";

// describe the data inside this slice
interface FollowersState {
    followers: User[]
}

// initial state, how redux treats the data before anyone dispatch anythers to it
const initialState: FollowersState = {
    followers: []
}

const followersSlice = createSlice({
    name: 'followers',
    initialState,
    reducers: {
        populate: (state, action: PayloadAction<User[]>) => {
            state.followers = action.payload
        },
        reset: (state) => {
            state.followers = initialState.followers
        },
        newFollow: (state, action: PayloadAction<User>) => {
            state.followers.push(action.payload)
        },
        newUnfollow: (state, action: PayloadAction<{id: string}>) => {
            state.followers = state.followers.filter(f => f.id !== action.payload.id)
        }
    }
})

export const { populate, newFollow, newUnfollow, reset } = followersSlice.actions 

export default followersSlice.reducer