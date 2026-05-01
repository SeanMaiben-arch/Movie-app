import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path:'movie-details',
    loadComponent: () => import('./movie-details/movie-details.page').then((m) => m.MovieDetailsPage)
      

    },
  {
    path: 'people-details',
    loadComponent: () => import('./people-details/people-details.page').then( m => m.PeopleDetailsPage)
  },
   {
    path: 'favourites',
    loadComponent: () => import('./favourites/favourites.page').then( m => m.FavouritesPage)
  },
  {
    path: 'search-results',
    loadComponent: () => import('./search-results-page/search-results-page.page').then( m => m.SearchResultsPagePage)
  },
  
];
