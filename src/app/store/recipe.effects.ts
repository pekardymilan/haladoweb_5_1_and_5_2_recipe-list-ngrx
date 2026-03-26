import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { RecipeService } from '../services/recipe.service';
import {
  clearSelectedRecipesAction,
  RecipeActionTypes,
  recipesLoadedAction,
  recipesRequestedAction,
} from './recipe.actions';
import { catchError, EMPTY, exhaustMap, forkJoin, map, switchMap, withLatestFrom } from 'rxjs';
import { Recipe } from '../model/recipe.model';
import { select, Store } from '@ngrx/store';
import { selectSelectedRecipes } from './recipe.selectors';
import { Router } from '@angular/router';

//effects handle async logic  of state, such as API calls
//effects are injectable classes containing rxjs flows from detecting an action, calling API and returning actions
@Injectable()
export class RecipeEffects {
  private readonly actions$ = inject(Actions);
  private readonly recipeService = inject(RecipeService);
  private readonly store = inject(Store);
  private readonly router = inject(Router);

  //after injecting every dependency we can create an effect with createEffect() and observe actions$ observer and detect a specific action
  loadRecipes$ = createEffect(() =>
    this.actions$.pipe(
      ofType(RecipeActionTypes.recipesRequested),
      exhaustMap(() =>
        //on the action we can call an API, then from the response of the API return an action which will modified the state like we specified on the reducer
        this.recipeService.getRecipes().pipe(
          map((recipes) => recipesLoadedAction({ recipes })),
          catchError(() => EMPTY)
        )
      )
    )
  );

  createRecipe$ = createEffect(() =>
    this.actions$.pipe(
      ofType(RecipeActionTypes.recipeCreate),
      switchMap(({ recipe }: { recipe: Recipe }) =>
        this.recipeService.createRecipe(recipe).pipe(
          map(() => {
            this.router.navigateByUrl('/recipes');
            //we can also return an action which we listen to in the effect, it will restart the flow and eventually modify the state
            return recipesRequestedAction();
          }),
          catchError(() => EMPTY)
        )
      )
    )
  );

  deleteRecipesAction$ = createEffect(() =>
    this.actions$.pipe(
      ofType(RecipeActionTypes.recipesDelete),
      withLatestFrom(this.store.pipe(select(selectSelectedRecipes))),
      switchMap(([_, recipeIds]) =>
        forkJoin(recipeIds.map((recipeId) => this.recipeService.deleteRecipe(recipeId))).pipe(
          map(() => {
            this.store.dispatch(clearSelectedRecipesAction());
            return recipesRequestedAction();
          }),
          catchError(() => EMPTY)
        )
      )
    )
  );
}
