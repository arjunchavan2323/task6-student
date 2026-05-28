import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { istd } from '../../model/student';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit, OnChanges {
  @Input()getstudentedit!:istd
@ViewChild('studentform') studentform!:NgForm
@Output()emitaddstudent :EventEmitter<istd>=new EventEmitter<istd>()
@Output()emitupdate :EventEmitter<istd>=new EventEmitter<istd>()

isineditmode :boolean=false
  constructor() { }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if(changes['getstudentedit'].currentValue){
      this.studentform.form.patchValue(this.getstudentedit)
      this.isineditmode=true
    }
  }

  onsubmit(){
if(this.studentform.valid){
   let new_student:istd={
    ...this.studentform.value,
    stdId:Date.now().toString()
   }
   this.studentform.reset()
   this.emitaddstudent.emit(new_student)
}
  }

  onupdate(){
if(this.studentform.valid){
      let new_stdupdated:istd={
      ...this.studentform.value,
      stdId:this.getstudentedit.stdId
    }
    this.emitupdate.emit(new_stdupdated)
    this.studentform.reset()
    this.isineditmode=false

}
  }

}
