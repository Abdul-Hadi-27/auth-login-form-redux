import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  users: JSON.parse(localStorage.getItem("users")) || [],
  currentUser: JSON.parse(localStorage.getItem("currentUser")) || null,
  isAuthenticated: !!localStorage.getItem("currentUser"),
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    registerUser: (state, action) => {
      const userExists = state.users.find(
        (user) => user.email === action.payload.email
      );

      if (userExists) {
        state.error = "User already exists";
      } else {
        state.users.push(action.payload);
        localStorage.setItem("users", JSON.stringify(state.users));
        state.error = null;
      }
    },

    loginUser: (state, action) => {
      const user = state.users.find(
        (user) => user.email === action.payload.email
      );

      if (!user) {
        state.error = "User not found/Invalid credentials";
        return;
      }

      if (user.password !== action.payload.password) {
        state.error = "Wrong password";
        return;
      }

      state.currentUser = {
        name: user.name,
        email: user.email,
      };
      state.isAuthenticated = true;
      
localStorage.setItem(
  "currentUser",
  JSON.stringify(state.currentUser)
);
      state.error = null;
    },

    logoutUser: (state) => {
      state.currentUser = null;
      state.isAuthenticated = false;
      localStorage.removeItem("currentUser");

      state.error = null;
    },

    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  registerUser,
  loginUser,
  logoutUser,
  clearError,
} = authSlice.actions;

export default authSlice.reducer;
