import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ResultTable } from "../result-table/result-table";

@Component({
  selector: 'app-podium',
  imports: [CommonModule, ResultTable],
  templateUrl: './podium.html',
  styleUrl: './podium.scss'
})
export class Podium {
  @Input() podiumMembers: string[] = [];
  @Output() hidePodiumEmitter = new EventEmitter();

  hidePodium() {
    this.hidePodiumEmitter.emit();
    this.podiumMembers = [];
  }
}
