import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type Post from "../models/Post";

// describe the data inside this slice
interface FeedState {
    feed: Post[]
}

// initial state, how redux treats the data before anyone dispatch anythers to it
const initialState: FeedState = {
    feed: []
}

const feedSlice = createSlice({
    name: 'feed',
    initialState,
    reducers: {
        populate: (state, action: PayloadAction<Post[]>) => {
            state.feed = action.payload
        },
        reset: (state) => {
            state.feed = initialState.feed
        }
    }
})

export const { populate, reset } = feedSlice.actions 

export default feedSlice.reducer