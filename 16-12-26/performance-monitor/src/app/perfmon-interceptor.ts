import { HttpInterceptorFn } from '@angular/common/http';
import { finalize } from 'rxjs';

export const perfmonInterceptor: HttpInterceptorFn = (req, next) => {
  let startTime = Date.now();

  return next(req).pipe(
    finalize(() => {
      let endTime = Date.now();
      let duration = endTime - startTime;
      console.log(`Request to ${req.url} took ${duration} ms.`);
    })
  );
};