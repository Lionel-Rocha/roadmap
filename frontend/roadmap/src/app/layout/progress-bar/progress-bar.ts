import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type Difficulty = 'EASY' | 'MEDIUM' | 'HARD';

const EXPONENT = 1.6;
const CURVE_COEFFICIENT: Record<Difficulty, number> = {
  EASY: 90,
  MEDIUM: 180,
  HARD: 275,
};

@Component({
  selector: 'app-progress-bar',
  standalone: true,
  imports: [CommonModule],
  styleUrl: './progress-bar.css',
  templateUrl: './progress-bar.html',
})
export class ProgressBar {
  @Input() xp = 0;
  @Input() difficulty: Difficulty = 'MEDIUM';
  @Input() segments = 10;

  get progressPercent(): number {
    const c = CURVE_COEFFICIENT[this.difficulty];

    let level = 1;
    let accumulated = 0;
    while (accumulated + this.xpForNextLevel(level, c) <= this.xp) {
      accumulated += this.xpForNextLevel(level, c);
      level++;
    }

    const next = this.xpForNextLevel(level, c);
    return Math.min(100, Math.round(((this.xp - accumulated) / next) * 100));
  }

  get squares(): number[] {
    const filled = Math.round((this.progressPercent / 100) * this.segments);
    return Array.from({ length: this.segments }, (_, i) => i < filled ? 1 : 0);
  }

  private xpForNextLevel(level: number, c: number): number {
    return Math.round(c * Math.pow(level, EXPONENT));
  }
}
