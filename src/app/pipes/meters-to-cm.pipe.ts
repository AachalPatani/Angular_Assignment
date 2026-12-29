import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'metersToCm',
})
export class MetersToCmPipe implements PipeTransform {
  // Converts a length in meters to centimeters (1 m = 100 cm)
  transform(value: number | null): number | null {
    // Return null if no valid number is provided
    if (value === null || isNaN(value)) {
      return null;
    }
    return value * 100;
  }
}
