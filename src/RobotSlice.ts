import {
  createSlice,
  createAsyncThunk,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type { userstype } from "./types";

export interface RobotState {
  robots: userstype[];
}

const initialState: RobotState = {
  robots: [],
};

export const fetchRobot = createAsyncThunk("robots/fetchRobot", async () => {
  const resp = await fetch("https://dummyjson.com/users");
  const data = await resp.json();
  return data.users;
});

const RobotSlice = createSlice({
  name: "robots",
  initialState,
  reducers: {
    addRobot(state, action: PayloadAction<userstype>) {
      state.robots.push(action.payload);
    },
    deleteRobot(state, action: PayloadAction<userstype["id"]>) {
      state.robots = state.robots.filter(
        (robot) => robot.id !== action.payload,
      );
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchRobot.fulfilled, (state, action) => {
      state.robots = action.payload;
    });
  },
});

export default RobotSlice.reducer;
export const { addRobot, deleteRobot } = RobotSlice.actions;