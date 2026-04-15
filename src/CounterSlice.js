import { createSlice } from "@reduxjs/toolkit";
export const counterSlice = createSlice({
    name: "counter",
    initialState: 0,
    reducers:{
        increment: (state, action) => {
            if (action.payload) {
                return state + action.payload
            } else {
                return state + 1
            }
        },
        decrement: (state, action) => {
            if (action.payload) {
                return state - action.payload
            } else {
                return state - 1
            }
        },
    },
    selectors: {
        getdoublecounter(state){
            return state * 2
        },
        getcounter(state, value){
            return state * value
        }
    }
})
export const {increment, decrement} = counterSlice.actions
export const {getdoublecounter, getcounter} = counterSlice.selectors