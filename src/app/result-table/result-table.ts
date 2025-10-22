import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Result } from '../results';

@Component({
  selector: 'app-result-table',
  imports: [CommonModule, FormsModule],
  templateUrl: './result-table.html',
  styleUrl: './result-table.scss'
})
export class ResultTable {
  @Input() results: Result[] = [];
  @Input() selectedRowIndex?: number;
  @Output() selectedRowIndexChange = new EventEmitter<number>();

  constructor() {}

  ngOnInit(): void {
  }

  selectRowIndex(index: number) {
    this.selectedRowIndexChange.emit(index);
  }
}
