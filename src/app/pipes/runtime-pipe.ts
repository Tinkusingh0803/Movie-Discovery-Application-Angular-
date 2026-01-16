import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'runtime'
})
export class RuntimePipe implements PipeTransform {

  transform(value: string | number): string {
    if (!value) return '';

    // "120 min" → 120
    const minutes = typeof value === 'string'
      ? parseInt(value.replace('min', '').trim(), 10)
      : value;

    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;

    return `${hours}h ${mins}m`;
  }
}
