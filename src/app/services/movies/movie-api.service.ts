import { Injectable, Inject } from '@angular/core';
import { HttpParams } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { HttpService } from './centralized-http.service';

@Injectable({
    providedIn: 'root'
})
export class MovieApiService {

    baseUrl = environment.omdb.baseUrl;
    apiKey = environment.omdb.apiKey;

    constructor(@Inject(HttpService) private httpService: HttpService) { } // ✅ fixed

    searchMovies(keyword: string, page: number = 1): Observable<any> {
        const params = new HttpParams()
            .set('s', keyword)
            .set('type', 'movie')
            .set('page', page.toString())
        // .set('apikey', this.apiKey);

        return this.httpService.get<any>(this.baseUrl, undefined, params);
    }

    getMovieById(imdbId: string): Observable<any> {
        const params = new HttpParams()
            .set('i', imdbId)
        // .set('apikey', this.apiKey);

        return this.httpService.get<any>(this.baseUrl, undefined, params);
    }
}
