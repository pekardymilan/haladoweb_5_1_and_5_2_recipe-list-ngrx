import { createAction, props } from '@ngrx/store';
import { Recipe } from '../model/recipe.model';

//for easier usage we create an enum that holds all of the feature's action
export enum RecipeActionTypes {
  recipesRequested = '[Recipe] Recipes Requested',
  recipesLoaded = '[Recipe] Recipes Loaded',
  recipeSelected = '[Recipe] Recipe Selected',
  clearSelectedRecipes = '[Recipe] Clear Selected Recipes',
  recipeCreate = '[Recipe] Recipe Create',
  recipesDelete = '[Recipe] Recipes Delete',
}

export const recipesRequestedAction = createAction(RecipeActionTypes.recipesRequested);

//we can user createAction() with the action name to create an action, and props() to add parameters to the action
export const recipesLoadedAction = createAction(
  RecipeActionTypes.recipesLoaded,
  props<{ recipes: Recipe[] }>()
);

export const recipeSelectedAction = createAction(
  RecipeActionTypes.recipeSelected,
  props<{ recipeId: number }>()
);

export const createRecipeAction = createAction(
  RecipeActionTypes.recipeCreate,
  props<{ recipe: Recipe }>()
);

export const clearSelectedRecipesAction = createAction(RecipeActionTypes.clearSelectedRecipes);

export const deleteRecipesAction = createAction(RecipeActionTypes.recipesDelete);
