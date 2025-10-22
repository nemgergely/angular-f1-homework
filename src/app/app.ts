import { Component } from '@angular/core';
import { Podium } from "./podium/podium";
import { ResultTable } from './result-table/result-table';
import { results } from './results';
import { NgIf } from "../../node_modules/@angular/common";

@Component({
  selector: 'app-root',
  imports: [ResultTable, Podium, NgIf],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  results = results;
  selectedRowIndex?: number = undefined;
}
