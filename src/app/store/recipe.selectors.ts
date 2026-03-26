import { createFeatureSelector, createSelector } from '@ngrx/store';
import { recipeFeatureKey, RecipeFeatureState } from './recipe.reducer';

//we need to specify which feature state we want to select from
export const selectFeature = createFeatureSelector<RecipeFeatureState>(recipeFeatureKey);

//with the createSelector we can create selectors which return an observable of the given state property or properties
export const selectRecipes = createSelector(selectFeature, (state) => state.recipes);
export const selectSelectedRecipes = createSelector(
  selectFeature,
  (state) => state.selectedRecipes
);
