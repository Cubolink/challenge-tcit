import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { RootState } from "../../store";
import * as postsApi from './postsApi'

export interface Post {
    id: number
    name: string
    description: string
}

export type PostDraft = Pick<Post, 'name' | 'description'>

interface PostsState {
    items: Post[]
    status: 'idle' | 'pending' | 'succeeded' | 'failed'
    error: string | null
    mutationStatus: 'idle' | 'pending' | 'succeeded' | 'failed'
    mutationError: string | null
}

const initialState: PostsState = {
    items: [],
    status: 'idle',
    error: null,
    mutationStatus: 'idle',
    mutationError: null,
};

export const fetchPosts = createAsyncThunk<Post[], void, { state: RootState }>('posts/fetchPosts', () => postsApi.getPosts(), {
    condition: (_arg, { getState }) => {
        return getState().posts.status !== 'pending'
    }
})

export const createPost = createAsyncThunk<Post, PostDraft, { state: RootState }>('posts/createPost', (post) => postsApi.createPost(post), {
    condition: (_post, { getState }) => {
        return getState().posts.mutationStatus !== 'pending'
    }
})

export const deletePost = createAsyncThunk<Post, number, { state: RootState }>('posts/deletePost', (id) => postsApi.deletePost(id), {
    condition: (_id, { getState }) => {
        return getState().posts.mutationStatus !== 'pending'
    }
})

const postsSlice = createSlice({
    name: 'posts',
    initialState,
    reducers: {
        resetMutationState(state) {
            if (state.mutationStatus === 'pending') return
            state.mutationStatus = 'idle'
            state.mutationError = null
        }
    },
    extraReducers: (builder) => {
        builder
        .addCase(fetchPosts.pending, (state) => {
            state.status = 'pending'
            state.error = null
        })
        .addCase(fetchPosts.fulfilled, (state, action) => {
            state.status = 'succeeded'
            state.items = action.payload
        })
        .addCase(fetchPosts.rejected, (state, action) => {
            state.status = 'failed'
            state.error = action.error.message ?? 'No se pudieron cargar las publicaciones.'
        })
        .addCase(createPost.pending, (state) => {
            state.mutationStatus = 'pending'
            state.mutationError = null
        })
        .addCase(createPost.fulfilled, (state, action) => {
            state.mutationStatus = 'succeeded'
            state.items.push(action.payload)
        })
        .addCase(createPost.rejected, (state, action) => {
            state.mutationStatus = 'failed'
            state.mutationError = action.error.message ?? 'No se pudo crear la publicación.'
        })
        .addCase(deletePost.pending, (state) => {
            state.mutationStatus = 'pending'
            state.mutationError = null
        })
        .addCase(deletePost.fulfilled, (state, action) => {
            state.mutationStatus = 'succeeded'
            state.items = state.items.filter((post) => post.id !== action.payload.id)
        })
        .addCase(deletePost.rejected, (state, action) => {
            state.mutationStatus = 'failed'
            state.mutationError = action.error.message ?? 'No se pudo eliminar la publicación.'
        });
    }
});

export const { resetMutationState } = postsSlice.actions;
export default postsSlice.reducer;
