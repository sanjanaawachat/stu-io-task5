import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Istu } from '../../models/Istu';

@Component({
  selector: 'app-stu-table',
  templateUrl: './stu-table.component.html',
  styleUrls: ['./stu-table.component.scss']
})
export class StuTableComponent implements OnInit {
@Input()getinputtable:Istu[]=[];
@Output()Emitremoveobj:EventEmitter<number>=new EventEmitter<number>();
@Output()Emiteditobj:EventEmitter<Istu>=new EventEmitter<Istu>();
  constructor() { }

  ngOnInit(): void {
    this.getinputtable;
  }

  oneditstu(editbtn:Istu){
console.log(editbtn);
this.Emiteditobj.emit(editbtn);

  }

  onremovebtn(id:number){
this.Emitremoveobj.emit(id);
  }

}

