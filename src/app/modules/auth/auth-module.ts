import { NgModule } from '@angular/core';

import { AuthRoutingModule } from './auth-routing-module';
import { SharedModule } from '../../shared/shared-module';
import { LoginComponent } from './pages/login/login';


@NgModule({
  declarations: [LoginComponent],
  imports: [AuthRoutingModule, SharedModule]
})
export class AuthModule { }