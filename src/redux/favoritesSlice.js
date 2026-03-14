import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  favoriteRecipes: [], // Updated to handle favorite articles
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    toggleFavorite: (state, action) => {
      const recipe = action.payload;
      const favoriteRecipesList = state.favorites?.favoriteRecipes || [];
      console.log('Before Toggling, favorite for recipe:', recipe);
      console.log('Before Toggling, favoriteRecipes:', state.favoriteRecipes);
      console.log('Before Toggling, favoriteRecipesList:', favoriteRecipesList);
      const existingIndex = state.favoriteRecipes.findIndex(
        (item) => item.idFood === recipe.idFood
      );
      console.log('Before Toggling, Existing Index:', existingIndex);
      if (existingIndex >= 0) {
        state.favoriteRecipes.splice(existingIndex, 1);
      } else {
        state.favoriteRecipes.push(recipe);
      }
      const existingIndex1 = state.favoriteRecipes.findIndex(
        (item) => item.idFood === recipe.idFood
      );
      console.log('After Toggling, Existing Index:', existingIndex1);
      console.log('After Toggling, favoriteRecipes:', state.favoriteRecipes);
      const favoriteRecipesList1 = state.favorites?.favoriteRecipes || [];
      console.log('After Toggling, favoriteRecipesList1:', favoriteRecipesList1);
    },
  },
});

export const { toggleFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;
