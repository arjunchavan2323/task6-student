import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { istd } from '../../model/student';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';

@Component({
  selector: 'app-student-table',
  templateUrl: './student-table.component.html',
  styleUrls: ['./student-table.component.scss']
})
export class StudentTableComponent implements OnInit {
@Input()getstudent!:Array<istd>
@Output()emitonremoved:EventEmitter<string>=new EventEmitter<string>()
@Output()emiteditstd:EventEmitter<istd>=new EventEmitter<istd>()

  constructor(private _matdailog : MatDialog) { }

  ngOnInit(): void {
  }

  trackbystuden(index:number, student:istd){
    return student.stdId
  }

  onremoved(id:string){

  let config=new MatDialogConfig()
  config.width='400px'
  config.disableClose=true
  config.data=`Are you sure Delete Data form Data base `
 let matref= this._matdailog.open(GetconfirmComponent, config)
 matref.afterClosed()
 .subscribe((isconform) => {
  if(isconform){
  this.emitonremoved.emit(id)
  }
 })
  }


  oneditbtn(std:istd){
this.emiteditstd.emit(std)
  }

}
