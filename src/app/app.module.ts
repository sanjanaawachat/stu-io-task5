import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { StuDasshboardComponent } from './shared/components/stu-dasshboard/stu-dasshboard.component';
import { StuFormComponent } from './shared/components/stu-form/stu-form.component';
import { StuTableComponent } from './shared/components/stu-table/stu-table.component';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    AppComponent,
    StuDasshboardComponent,
    StuFormComponent,
    StuTableComponent
  ],
  imports: [
    BrowserModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
