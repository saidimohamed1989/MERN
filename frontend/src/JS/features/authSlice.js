import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/axios";



//action
// --------------------------register---------------------------
export const register = createAsyncThunk( "auth/register",  async ( newUser, thunkAPI ) => {
    try {
        const result = await api.post( "/auth/register", newUser );
        console.log("result", result)
        return {message:result.data.message};
    } catch ( error ) {
        return thunkAPI.rejectWithValue( error.response.data.errors);
    }
} );
// --------------------------login---------------------------
export const login = createAsyncThunk( "auth-login", async ({ email, password, navigate }, thunkAPI ) => {
    try {
        console.log( email, password );
        const result = await api.post( "/auth/login", {email, password} );
        const user = result.data.user;
        console.log(result);
        if ( user.role.titre === "ADMIN" ) {
            navigate( "/admin/dashboard" );
        }
        else {
             navigate( "/Unauthorized" );
        }
        return {user, message:result.data.message};
    } catch ( error ) {
        console.log( error.message );
        return thunkAPI.rejectWithValue( error.response.data.errors);
    }
} );
// ---------------------logout-----------------------------
export const logout = createAsyncThunk( "auth/logout",async ( _, thunkAPI ) => {
    try {
        await api.post("/auth/logout" );
    } catch ( error ) {
        return thunkAPI.rejectWithValue( error.response.data.errors);
    }
} );
// ------------------------current-------------------
export const current = createAsyncThunk( "auth/current",async (_, thunkAPI ) => {
    try {
        const result = await api.get( "/auth/current" );
        return result.data.user ;

    } catch ( error ) {
        return thunkAPI.rejectWithValue( error.response.data.errors);
    }   
} );
//reducer
//-----------------slice------------------------
const authSlice = createSlice( {
    name:"auth",
    initialState:{
        user: JSON.parse(localStorage.getItem('user')) || null,
        errors:null,
        success:null,
        loading:false,
        initializing:false
    },
    reducers:{
        clearErrors:( state ) => {
            state.errors = null;
        },
        clearSuccess:( state ) => {
            state.success = null;
        },

    },
    extraReducers:(build) => {
        //register
        build.addCase( register.pending,( state ) => {
            state.loading = true;
            state.errors = null;
            state.success = null;
        } ).addCase( register.fulfilled,( state,action ) => {
            state.loading = false;
            state.success = action.payload.message;

        } ).addCase( register.rejected,( state,action ) => {
            state.loading = false;
            state.errors = action.payload;
        } );
        //login
        build.addCase( login.pending,( state ) => {
            state.loading = true;
            state.errors = null;
            state.success = null;
        } ).addCase( login.fulfilled,( state,action ) => {
            state.loading = false;
            state.user = action.payload.user;
            state.success = action.payload.message;
            try { localStorage.setItem('user', JSON.stringify(action.payload.user)); } catch {}
        } ).addCase( login.rejected,( state,action ) => {
            state.loading = false;
            state.errors = action.payload;
        } );
        //logout
        build.addCase( logout.fulfilled,( state ) => {
            state.user = null;
            localStorage.removeItem('user');
    }, );
        //current
        build.addCase( current.pending,( state ) => {
            state.initializing = true;   
        } ).addCase( current.fulfilled,( state,action ) => {
            state.initializing = false;
            state.user = action.payload;
            try { localStorage.setItem('user', JSON.stringify(action.payload)); } catch {}
    }, ).addCase( current.rejected,( state ) => {
            state.initializing = false;
            state.user = null;
            localStorage.removeItem('user');
           
        } );
    },


} );
export const { clearErrors,clearSuccess } = authSlice.actions;
export default authSlice.reducer;
