import { Component, OnInit } from '@angular/core';
import { istd } from '../../model/student';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-student-dashboard',
  templateUrl: './student-dashboard.component.html',
  styleUrls: ['./student-dashboard.component.scss']
})
export class StudentDashboardComponent implements OnInit {
  editstdobj!:istd
StudentArr:Array<istd>=[
  {
    fname:'Jhon',
    lname:'Doe',
    email:'jhondoe@gmail.com',
    Iscomplete:true,
    stdId:'123'
  },
   {
    fname:'May',
    lname:'Doe',
    email:'maydoe@gmail.com',
    Iscomplete:false,
    stdId:'1243'
  },

   {
    fname:'Angular',
    lname:'java',
    email:'mayjava@gmail.com',
    Iscomplete:true,
    stdId:'144243'
  },
]
  constructor(private _snackbar : SnackbarService) { }

  ngOnInit(): void {
  }

  addstudent(addstd:istd){
    this.StudentArr.push(addstd)
    this._snackbar.opensnackbar(`Student  Added the successfully ${addstd.fname} `)
  }

  onremoved(id:string){
    let getindex=this.StudentArr.findIndex(s => (s.stdId===id))
   let removedarr= this.StudentArr.splice(getindex, 1)
    this._snackbar.opensnackbar(`Student  Removed are successfully ${removedarr[0].stdId} `)

  }

  oneditstd(editstd:istd){
this.editstdobj=editstd
  }

  onupdatebtn(updatedobj:istd){
    let getindex=this.StudentArr.findIndex(s => (s.stdId===updatedobj.stdId))
    this.StudentArr[getindex]=updatedobj
    this._snackbar.opensnackbar(`Student  Updated are successfully ${updatedobj.fname} `)

  }

}
