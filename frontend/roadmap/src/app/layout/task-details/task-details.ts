import {Component, Inject} from '@angular/core';
import {Quest} from '../../models/quest';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef, MatDialogTitle
} from '@angular/material/dialog';
import {MatButton} from '@angular/material/button';

export interface TaskDetailsData {
  quest: Quest;
  lifeAreaName?: string;
}

@Component({
  imports: [
    MatDialogActions,
    MatButton,
    MatDialogClose,
    MatDialogContent,
    MatDialogTitle
  ],
  selector: 'app-task-details',
  styleUrl: './task-details.css',
  templateUrl: './task-details.html',
})
export class TaskDetailsDialog {
  constructor(
    public dialogRef: MatDialogRef<TaskDetailsDialog>,
    @Inject(MAT_DIALOG_DATA) public data: TaskDetailsData,
  ) {}
}

export class TaskDetails {
}