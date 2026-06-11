import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { Istu } from '../../models/Istu';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-stu-form',
  templateUrl: './stu-form.component.html',
  styleUrls: ['./stu-form.component.scss']
})
export class StuFormComponent implements OnInit ,OnChanges{
@ViewChild('stuForm')stuForm!:NgForm;
@Input()geteditptch!:Istu;
  editobj!:Istu;
@Output() emitnewobj:EventEmitter<Istu>=new EventEmitter<Istu>();
@Output() emitupdateobj:EventEmitter<Istu>=new EventEmitter<Istu>();

  constructor() { }
  ngOnChanges(changes: SimpleChanges): void {
if (!!changes['geteditptch'].currentValue) {
  this.stuForm.form.patchValue(this.geteditptch);
}
  }

  ngOnInit(): void {
  }
onAddStudent(){
  let addobj:Istu={
    ...this.stuForm.value,
    id:Date.now().toString()
  }
  console.log(addobj);
this.emitnewobj.emit(addobj);
  
}

onupdatebtn(){
  let updateobj:Istu={
    ...this.stuForm.value,
    id:this.geteditptch.id
  
  }
   console.log(updateobj);
this.emitupdateobj.emit(updateobj);
}

}
