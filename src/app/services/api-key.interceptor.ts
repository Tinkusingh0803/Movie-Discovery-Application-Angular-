import { HttpInterceptorFn } from '@angular/common/http';
import { environment } from '../../environments/environment';

export const ApiKeyInterceptor: HttpInterceptorFn = (req, next) => {
    const updatedReq = req.clone({
        params: req.params.set('apikey', environment.omdb.apiKey)
    });

    return next(updatedReq);
};