import { Component } from '@angular/core';
import {MatToolbar} from '@angular/material/toolbar';
import {dateTimestampProvider} from 'rxjs/internal/scheduler/dateTimestampProvider';
import {formatDate} from '@angular/common';
import {HeaderActions} from '../header-actions/header-actions';

@Component({
  imports: [
    MatToolbar,
    HeaderActions
  ],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  protected readonly dateTimestampProvider = dateTimestampProvider;
  protected readonly formatDate = formatDate;
}
