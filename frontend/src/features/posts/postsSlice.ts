import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export interface Post {
    id: number
    name: string
    description: string
}

export type PostDraft = Pick<Post, 'name' | 'description'>

interface PostsState {
    items: Post[]
}

const initialState: PostsState = {
    items: [
        {
            id: 1,
            name: "Example post",
            description: "This temporary post comes from the Redux store.",
        }
    ]
};

const postsSlice = createSlice({
    name: 'posts',
    initialState,
    reducers: {
        postsLoaded(state, action: PayloadAction<Post[]>) {
            state.items = action.payload
        }
    }
});

export const { postsLoaded } = postsSlice.actions;
export default postsSlice.reducer;
