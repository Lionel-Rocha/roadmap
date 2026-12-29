import { Component, Inject } from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
} from '@angular/material/dialog';
import { BossService } from '../../../../core/services/boss.service';
import { QuestService } from '../../../../core/services/quest.service';
import { Boss } from '../../models/boss';
import { Quest } from '../../models/quest';

export type ActivityDetailsData =
  | { type: 'quest'; quest: Quest }
  | { type: 'boss'; boss: Boss };

@Component({
  imports: [MatDialogActions, MatDialogClose, MatDialogContent, MatDialogTitle],
  selector: 'app-activity-details-dialog',
  styleUrl: './activity-details-dialog.css',
  templateUrl: './activity-details-dialog.html',
})
export class ActivityDetailsDialog {
  completing = false;
  error: string | null = null;

  constructor(
    public dialogRef: MatDialogRef<ActivityDetailsDialog, boolean>,
    @Inject(MAT_DIALOG_DATA) public data: ActivityDetailsData,
    private questService: QuestService,
    private bossService: BossService,
  ) {}

  get title(): string {
    return this.data.type === 'quest' ? this.data.quest.name : this.data.boss.name;
  }

  get completed(): boolean {
    return this.data.type === 'quest'
      ? this.data.quest.completed
      : this.data.boss.status === 'COMPLETED';
  }

  get statusLabel(): string {
    if (this.completed) {
      return this.data.type === 'quest' ? 'Concluída' : 'Derrotado';
    }
    return this.data.type === 'quest' ? 'Ativa' : 'Ativo';
  }

  complete(): void {
    if (this.completed || this.completing) {
      return;
    }

    this.completing = true;
    this.error = null;
    const request = this.data.type === 'quest'
      ? this.questService.markAsCompleted(this.data.quest.id)
      : this.bossService.markAsCompleted(this.data.boss.id);

    request.subscribe({
      next: () => this.dialogRef.close(true),
      error: error => {
        console.error(`Failed to complete ${this.data.type}:`, error);
        this.error = 'Não foi possível concluir. Tente novamente.';
        this.completing = false;
      },
    });
  }
}
