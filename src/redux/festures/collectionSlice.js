import { createSlice } from "@reduxjs/toolkit";
import { Bounce, toast } from 'react-toastify';

const initialState = {
    items: JSON.parse(localStorage.getItem('collection')) || []
}

const collectionSlice = createSlice({
    name: 'collection',
    initialState,
    reducers: {
        addCollection: (state, action) => {
            const alreadyExist = state.items.find(
                item => item.id === action.payload.id
            )

            if (!alreadyExist) {
                state.items.push(action.payload)
                localStorage.setItem('collection', JSON.stringify(state.items))
            }
        },

        removeCollection: (state, action) => {
            state.items = state.items.filter(
                item => item.id != action.payload.id
            )

            localStorage.setItem('collection', JSON.stringify(state.items))
        },

        clearCollection: (state, action) => {
            state.items = [];
            localStorage.removeItem('collection')
        },

        addedToast: () => {
            toast.success('Added to Collection!', {
                position: "top-center",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
                transition: Bounce,
            });
        },

        removedToast: () => {
            toast.error('Removed from collection!', {
                position: "top-center",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
                transition: Bounce,
            });
        },

        clearedToast: () => {
            toast.error('Collection cleared!', {
                position: "top-center",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
                transition: Bounce,
            });
        },




    }
})


export const { addCollection, removeCollection, clearCollection, addedToast, removedToast, clearedToast } = collectionSlice.actions;

export default collectionSlice.reducer;