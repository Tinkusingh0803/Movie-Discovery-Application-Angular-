import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { MovieDetails } from './pages/movie-details/movie-details';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'movie/:id', component: MovieDetails },
    {
        path: 'search',
        loadComponent: () =>
            import('../app/pages/search/search').then(m => m.Search)
    },
    {
        path: 'favorites',
        loadComponent: () =>
            import('./pages/favorites/favorites').then(m => m.Favorites)
    },
    {
        path: 'genre/:genreName',
        loadComponent: () =>
            import('./pages/genre/genre').then(m => m.Genre)
    }


];
