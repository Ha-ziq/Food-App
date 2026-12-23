import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { createFood, deleteFood, getFood, getFoods, updateFood } from "./api/foods";

// ---------- Thunks: the async work (talking to Rails) ----------

// Loads all foods
export const fetchFoods = createAsyncThunk("foods/fetchFoods", async () => {
  const foods = await getFoods();
  return foods;
});

// Loads one food (used by the detail and edit pages, e.g. after a page refresh)
export const fetchFood = createAsyncThunk("foods/fetchFood", async (id) => {
  const food = await getFood(id);
  return food; // undefined if Rails said "not found"
});

// The error we show on the form when Rails can't be reached at all
const SERVER_DOWN = { base: ["Could not reach the server. Is Rails running?"] };

// Creates a food. If Rails rejects it, send the validation errors back to the page.
export const addFood = createAsyncThunk("foods/addFood", async (food, { rejectWithValue }) => {
  try {
    const result = await createFood(food);
    if (result.errors) return rejectWithValue(result.errors);
    return result.data;
  } catch {
    return rejectWithValue(SERVER_DOWN);
  }
});

// Updates a food. A thunk gets only ONE argument, so we pass { id, food } together.
export const editFood = createAsyncThunk("foods/editFood", async ({ id, food }, { rejectWithValue }) => {
  try {
    const result = await updateFood(id, food);
    if (result.errors) return rejectWithValue(result.errors);
    return result.data;
  } catch {
    return rejectWithValue(SERVER_DOWN);
  }
});

// Deletes a food, then gives back its id (Rails sends back nothing for a delete)
export const removeFood = createAsyncThunk("foods/removeFood", async (id) => {
  await deleteFood(id);
  return id;
});

// ---------- The slice: what the state looks like and how it changes ----------

// What the foods section of the store looks like when the app starts
const initialState = {
  items: [], // the list of foods (empty until we load them)
  loading: false, // true while the list is loading
  error: null, // an error message if loading the list fails
};

const foodsSlice = createSlice({
  name: "foods",
  initialState: initialState,
  reducers: {}, // no simple (non-async) actions yet

  extraReducers: (builder) => {
    builder
      // ----- load the whole list -----
      .addCase(fetchFoods.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFoods.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchFoods.rejected, (state) => {
        state.loading = false;
        state.error = "Could not load foods. Is the Rails server running?";
      })

      // ----- load one food: put it in the list (or replace the old copy) -----
      .addCase(fetchFood.fulfilled, (state, action) => {
        const food = action.payload;
        if (!food) return; // not found: nothing to save

        const index = state.items.findIndex((item) => item.id === food.id);
        if (index === -1) {
          state.items.push(food); // not in the list yet: add it
        } else {
          state.items[index] = food; // already there: replace it with the fresh copy
        }
      })

      // ----- created: add the new food to the list -----
      .addCase(addFood.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })

      // ----- updated: replace the old copy in the list -----
      .addCase(editFood.fulfilled, (state, action) => {
        const food = action.payload;
        const index = state.items.findIndex((item) => item.id === food.id);
        if (index !== -1) {
          state.items[index] = food;
        }
      })

      // ----- deleted: remove that one food from the list -----
      .addCase(removeFood.fulfilled, (state, action) => {
        state.items = state.items.filter((food) => food.id !== action.payload);
      });
  },
});

export default foodsSlice.reducer;
