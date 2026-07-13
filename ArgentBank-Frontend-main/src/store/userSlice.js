import { createSlice } from "@reduxjs/toolkit"

export const userSlice = createSlice({
    name: 'auth',
    initialState: {
        token: null,
        userName: '',
    },
    reducers: {
        logIn: (currentState, action) => {
            currentState.token = action.payload
        },
        logOut: (currentState) => {
            currentState.token = null
        },
        updateUserName: (currentState, action) => {
            currentState.userName = action.payload 
        }
    }
})

export const { logIn, logOut, updateUserName } = userSlice.actions

export default userSlice.reducer