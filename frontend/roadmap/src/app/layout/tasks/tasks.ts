import {Component, inject, OnInit} from '@angular/core';
import {ChangeDetectorRef} from '@angular/core';
import {
  MatCell, MatCellDef,
  MatColumnDef,
  MatHeaderCell, MatHeaderCellDef,
  MatHeaderRow, MatHeaderRowDef, MatRow, MatRowDef,
  MatTable,
  MatTableDataSource
} from '@angular/material/table';
import {HttpClient} from '@angular/common/http';
import {QuestService} from '../../../../core/services/quest.service';
import {formatDate} from '@angular/common';
import {Quest} from '../../models/quest';
import {LifeAreaService} from '../../../../core/services/lifearea.service';
import {forkJoin} from 'rxjs';
import {TaskDetailsData, TaskDetailsDialog} from '../task-details/task-details';
import {MatDialog} from '@angular/material/dialog';

@Component({
  imports: [
    MatTable,
    MatColumnDef,
    MatHeaderCell,
    MatCell,
    MatCellDef,
    MatHeaderCellDef,
    MatHeaderRow,
    MatRow,
    MatHeaderRowDef,
    MatRowDef,
  ],
  selector: 'app-tasks',
  styleUrl: './tasks.css',
  templateUrl: './tasks.html',
})
export class Tasks implements OnInit {
  displayedColumns: string[] = ['name','lifeArea','completed'];
  dataSource = new MatTableDataSource<Quest>();
  lifeAreaNames = new Map<string, string>();

  constructor(
    private questService: QuestService,
    private lifeAreaService: LifeAreaService,
    private changeDetector: ChangeDetectorRef
  ) { }

    ngOnInit() {
      const now = formatDate(new Date(), 'yyyy-MM-dd', 'pt-BR');
      forkJoin({
        quests: this.questService.readByDate({ "date": now, "playerId": '46f90037-0ccb-4d47-b968-bc31d67f4b83'}),
        lifeAreas: this.lifeAreaService.list('46f90037-0ccb-4d47-b968-bc31d67f4b83')
      }).subscribe(({ quests, lifeAreas }) => {
        lifeAreas.forEach(la => this.lifeAreaNames.set(la.id, la.name));
        this.dataSource.data = quests;
        this.changeDetector.markForCheck();
        console.log(this.dataSource.data);
      });
  }

  private dialog = inject(MatDialog);

  openQuestDialog(quest: Quest) {
    const data: TaskDetailsData = {
      quest,
      lifeAreaName: this.lifeAreaNames.get(quest.lifeAreaId),
    };

    this.dialog.open(TaskDetailsDialog, {
      width: '480px',
      maxWidth: 'calc(100vw - 24px)',
      data,
      autoFocus: false,
    });
  }

}

