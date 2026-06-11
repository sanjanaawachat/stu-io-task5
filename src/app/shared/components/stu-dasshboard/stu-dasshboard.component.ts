import { Component, OnInit } from '@angular/core';
import { Istu } from '../../models/Istu';

@Component({
  selector: 'app-stu-dasshboard',
  templateUrl: './stu-dasshboard.component.html',
  styleUrls: ['./stu-dasshboard.component.scss']
})
export class StuDasshboardComponent implements OnInit {
  editobj!:Istu;
  stuArr: Istu[] = [
    {
      id: 1,
      fullName: 'Rahul Sharma',
      email: 'rahul@gmail.com',
      mobile: '9876543210'
    },
    {
      id: 2,
      fullName: 'Priya Patil',
      email: 'priya@gmail.com',
      mobile: '9876543211'
    },
    {
      id: 3,
      fullName: 'Amit Kumar',
      email: 'amit@gmail.com',
      mobile: '9876543212'
    }
  ];
  constructor() { }

  ngOnInit(): void {
  }
  onaddobj(newObj: Istu) {
    this.stuArr.push(newObj);
  }

onremovebtn(id:number){
let getIndex= this.stuArr.findIndex(t=>t.id===id);
this.stuArr.splice(getIndex,1);
}

oneditbtn(editbtn:Istu){
this.editobj=editbtn;
}

onupdateobj(updateobj:Istu){
let getIndex= this.stuArr.findIndex(t=>t.id===updateobj.id);
this.stuArr[getIndex]=updateobj;
}


}
