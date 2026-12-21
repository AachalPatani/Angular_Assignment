import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'metersToCm',
})
export class MetersToCmPipe implements PipeTransform {
  transform(value: number | null): number | null {
    if (value === null || isNaN(value)) {
      return null;
    }
    return value * 100;
  }
}
