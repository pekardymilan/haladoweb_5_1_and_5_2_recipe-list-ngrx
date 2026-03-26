import { Component, inject, OnInit, signal } from '@angular/core';
import { Recipe } from '../../model/recipe.model';
import { CommonModule } from '@angular/common';
import { RecipeCard } from '../recipe-card/recipe-card';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { RecipeSearchPipe } from '../../recipe-search-pipe';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { select, Store } from '@ngrx/store';
import {
  deleteRecipesAction,
  recipeSelectedAction,
  recipesRequestedAction,
} from '../../store/recipe.actions';
import { selectRecipes, selectSelectedRecipes } from '../../store/recipe.selectors';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-recipe-list',
  imports: [
    CommonModule,
    RecipeCard,
    MatGridListModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    RecipeSearchPipe,
    ReactiveFormsModule,
  ],
  templateUrl: './recipe-list.html',
  styleUrl: './recipe-list.css',
})
export class RecipeList implements OnInit {
  private readonly formBuilder = inject(FormBuilder);
  private readonly store = inject(Store);
  private readonly router = inject(Router);

  ngOnInit(): void {
    this.store.dispatch(recipesRequestedAction());
    //we set the recipes signal value to the latest state so here in the local state we can work with it
    //if we only need it on the template code we could also use async pipe
    this.recipes$.subscribe((recipes) => this.recipes.set(recipes));
  }

  //we select the state property observable, which will emit the latest value of the selected state slice
  recipes$ = this.store.pipe(select(selectRecipes));
  recipes = signal<Recipe[]>([]);
  //we can also use toSignal which automatically transforms observables to signals
  selectedRecipes = toSignal(this.store.pipe(select(selectSelectedRecipes)), { initialValue: [] });

  searchControl = this.formBuilder.control<string>('');

  get searchString() {
    return this.searchControl.value;
  }

  onCreate() {
    this.router.navigateByUrl('/recipes/create');
  }

  onSelect(recipeId: number) {
    this.store.dispatch(recipeSelectedAction({ recipeId }));
  }

  onDeleteMany() {
    this.store.dispatch(deleteRecipesAction());
  }
}
