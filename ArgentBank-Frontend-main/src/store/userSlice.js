import { createSlice } from "@reduxjs/toolkit"

export const userSlice = createSlice({
    name: 'auth',
    initialState: {token: null},
    reducers: {
        logIn: (currentState, action) => {
            currentState.token = action.payload
        },
        logOut: (currentState) => {
            currentState.token = null
        }
    }
})

export const { logIn, logOut } = userSlice.actions

export default userSlice.reducer