import { Injectable, signal, computed } from '@angular/core';
import { MovieApiService } from './movie-api.service';
import { forkJoin } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class MovieStore {

    /** ---------------- STATE ---------------- */
    readonly movies = signal<any[]>([]); // search / single category
    readonly categoryMovies = signal<Record<string, any[]>>({});
    readonly loading = signal<boolean>(false);

    readonly searchText = signal<string>('');
    readonly selectedCategory = signal<string>('Home');

    /** ⭐ FAVORITES */
    readonly favorites = signal<any[]>([]);

    /** ---------------- COMPUTED ---------------- */
    readonly totalMovies = computed(() => this.movies().length);
    readonly totalFavorites = computed(() => this.favorites().length);
    readonly genreMovies = signal<any[]>([]);

    constructor(private movieApi: MovieApiService) { }

    /** ---------------- SEARCH ---------------- */
    searchMovies(query: string): void {
        if (!query.trim()) return;

        this.loading.set(true);
        this.selectedCategory.set('Search');

        this.movieApi.searchMovies(query).subscribe({
            next: res => {
                this.movies.set(res?.Search ?? []);
                this.loading.set(false);
            },
            error: () => {
                this.movies.set([]);
                this.loading.set(false);
            }
        });
    }

    /** ---------------- SINGLE CATEGORY ---------------- */
    loadCategory(query: string, label: string): void {
        this.selectedCategory.set('Home');
        this.loading.set(true);

        this.movieApi.searchMovies(query).subscribe({
            next: res => {
                this.categoryMovies.update(prev => ({
                    ...prev,
                    [label]: (res.Search ?? []).slice(0, 10)
                }));
                this.loading.set(false);
            },
            error: () => {
                this.loading.set(false);
            }
        });
    }


    /** ---------------- MULTI CATEGORY (HOME PAGE) ---------------- */
    loadAllCategories(categories: { label: string; query: string }[]): void {
        categories.forEach(cat => {
            this.movieApi.searchMovies(cat.query).subscribe({
                next: res => {
                    this.categoryMovies.update(state => ({
                        ...state,
                        [cat.label]: (res?.Search ?? []).slice(0, 10) // ⭐ min 10
                    }));
                }
            });
        });
    }

    /** ---------------- FAVORITES ---------------- */
    loadFavorites(): void {
        const stored = localStorage.getItem('watchlist');

        if (!stored) {
            this.favorites.set([]);
            return;
        }

        const ids: string[] = JSON.parse(stored);
        if (!ids.length) {
            this.favorites.set([]);
            return;
        }

        this.loading.set(true);

        const requests = ids.map(id => this.movieApi.getMovieById(id));

        forkJoin(requests).subscribe({
            next: movies => {
                this.favorites.set(
                    movies.filter(m => m?.Response === 'True')
                );
                this.loading.set(false);
            },
            error: () => {
                this.favorites.set([]);
                this.loading.set(false);
            }
        });
    }

    addToFavorites(movie: any): void {
        const exists = this.favorites().some(m => m.imdbID === movie.imdbID);
        if (exists) return;

        const updated = [...this.favorites(), movie];
        this.favorites.set(updated);

        localStorage.setItem(
            'watchlist',
            JSON.stringify(updated.map(m => m.imdbID))
        );
    }

    removeFromFavorites(imdbID: string): void {
        const updated = this.favorites().filter(m => m.imdbID !== imdbID);
        this.favorites.set(updated);

        localStorage.setItem(
            'watchlist',
            JSON.stringify(updated.map(m => m.imdbID))
        );
    }

    isFavorite(imdbID: string): boolean {
        return this.favorites().some(m => m.imdbID === imdbID);
    }
    loadGenreMovies(genre: string, page: number): void {
        this.loading.set(true);

        this.movieApi.searchMovies(genre, page).subscribe({
            next: res => {
                const newMovies = res.Search ?? [];
                this.genreMovies.update(old => [...old, ...newMovies]);
                this.loading.set(false);
            },
            error: () => {
                this.loading.set(false);
            }
        });
    }
}
