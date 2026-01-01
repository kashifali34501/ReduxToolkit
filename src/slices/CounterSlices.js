import { createSlice } from "@reduxjs/toolkit";

// Store only one in the application
// Slice means a piece of Reducer. Store have multiple slices of work
// In Slice
// First name of Reducer same as which you write in Store
// initialState
// reducers: An object of functions that define how the state can be updated.
// Actions: Which i add in reducer to change the state

const CounterSlice = createSlice({
    name: 'counter',
    initialState: {
        value: 0,
    },
    reducers: {
        increment: (state) => {
            state.value += 1
        },
        decrement: (state) => {
            state.value -= 1;
        }
    },
});

export const { increment } = CounterSlice.actions;
export const { decrement } = CounterSlice.actions;
export default CounterSlice.reducer;