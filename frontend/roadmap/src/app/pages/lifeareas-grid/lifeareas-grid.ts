import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {LifeAreaService} from '../../../../core/services/lifearea.service';
import {LifeArea} from '../../models/lifearea';
import {Quest} from '../../models/quest';
import {QuestService} from '../../../../core/services/quest.service';
import {GoalService} from '../../../../core/services/goal.service';
import {Goal} from '../../models/goal';
@Component({
  imports: [],
  selector: 'app-lifeareas-grid',
  styleUrl: './lifeareas-grid.css',
  templateUrl: './lifeareas-grid.html',
})
export class LifeareasGrid implements OnInit {
  private route = inject(ActivatedRoute);

  area: string | null = '';
  lifeAreaInformation: LifeArea | undefined;
  quests: Quest[] | undefined;
  goals: Goal[] | undefined;

  constructor(
    private lifeAreaService: LifeAreaService,
    private questService: QuestService,
    private goalService: GoalService,
    private changeDetector: ChangeDetectorRef,
    ) {}


  ngOnInit() {
    this.area = this.route.snapshot.paramMap.get('category');
    if (this.area != null) {
      this.lifeAreaService.get(this.area).subscribe(data => {
        this.lifeAreaInformation = data;
        this.changeDetector.markForCheck();
      });

      this.questService.readAllQuests(this.area).subscribe(data => {
        this.quests = data;
        this.changeDetector.markForCheck();
      });

      this.goalService.readFromArea(this.area).subscribe(data => {
        this.goals = data;
        this.changeDetector.markForCheck();
      })
    }

  }
}
