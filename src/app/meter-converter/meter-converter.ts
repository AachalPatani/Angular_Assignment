import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MetersToCmPipe } from '../pipes/meters-to-cm.pipe';

@Component({
  imports: [FormsModule, MetersToCmPipe],
  selector: 'app-meter-converter',
  styleUrl: './meter-converter.scss',
  templateUrl: './meter-converter.html',
})
export class MeterConverter {
  meters: number | null = null;
}
