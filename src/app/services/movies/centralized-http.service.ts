import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, finalize } from 'rxjs/operators';

@Injectable({
    providedIn: 'root' // ✅ crucial
})
export class HttpService {

    loading = signal(false);

    constructor(private http: HttpClient) { }

    get<T>(url: string, headers?: any, params?: any): Observable<T> {
        this.loading.set(true);
        return this.http.get<T>(url, { headers, params }).pipe(
            catchError(this.handleError),
            finalize(() => this.loading.set(false))
        );
    }

    private handleError(error: any) {
        console.error('HTTP Error:', error);
        return throwError(() => error.message || 'Server error');
    }
}
