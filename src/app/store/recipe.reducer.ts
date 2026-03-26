import { createReducer, on } from '@ngrx/store';
import { Recipe } from '../model/recipe.model';
import {
  clearSelectedRecipesAction,
  recipeSelectedAction,
  recipesLoadedAction,
} from './recipe.actions';

//we crate feature states which holds state of a given slice of the whole app
//this way we can separate our logic and state too
export const recipeFeatureKey = 'recipeFeature';

export type RecipeFeatureState = {
  recipes: Recipe[];
  selectedRecipes: number[];
};

export const initialState: RecipeFeatureState = {
  recipes: [],
  selectedRecipes: [],
};

//we can create a reducer by setting our default state, and on() methods listen for the given action and modify state as we implemented the logic
export const recipeReducer = createReducer(
  initialState,
  //the state is immutable, so we cannot modify it like state.recipes = recipes, we need to return a new modified state object
  on(recipesLoadedAction, (state, { recipes }) => ({ ...state, recipes })),
  on(recipeSelectedAction, (state, { recipeId }) => ({
    ...state,
    selectedRecipes: state.selectedRecipes.includes(recipeId)
      ? state.selectedRecipes.filter((id) => id !== recipeId)
      : [...state.selectedRecipes, recipeId],
  })),
  on(clearSelectedRecipesAction, (state) => ({ ...state, selectedRecipes: [] }))
);
