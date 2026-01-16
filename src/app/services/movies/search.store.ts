import { Injectable, signal, computed } from '@angular/core';
import { MovieApiService } from '../../services/movies/movie-api.service';

@Injectable({ providedIn: 'root' })
export class SearchStore {
    searchText = signal('');
    movies = signal<any[]>([]);
    page = signal(1);
    totalResults = signal(0);
    loading = signal(false);

    recentSearches = signal<string[]>(
        JSON.parse(localStorage.getItem('recentSearches') || '[]')
    );

    hasMore = computed(() =>
        this.movies().length < this.totalResults()
    );

    constructor(private api: MovieApiService) { }

    search(reset = false) {
        if (!this.searchText().trim()) return;

        if (reset) {
            this.page.set(1);
            this.movies.set([]);
        }

        this.loading.set(true);

        this.api.searchMovies(this.searchText(), this.page())
            .subscribe(res => {
                this.movies.update(m => [...m, ...(res.Search || [])]);
                this.totalResults.set(+res.totalResults || 0);
                this.loading.set(false);
            });

        this.saveRecentSearch(this.searchText());
    }

    loadMore() {
        this.page.update(p => p + 1);
        this.search();
    }

    clearSearch() {
        this.searchText.set('');
        this.movies.set([]);
        this.totalResults.set(0);
    }

    private saveRecentSearch(text: string) {
        const updated = [
            text,
            ...this.recentSearches().filter(s => s !== text)
        ].slice(0, 5);

        this.recentSearches.set(updated);
        localStorage.setItem('recentSearches', JSON.stringify(updated));
    }
}
