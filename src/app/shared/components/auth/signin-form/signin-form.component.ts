import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { selectAppProp } from '../../../../core/data-access/application/application.selector';
import { AuthenticationActions } from '../../../../core/data-access/authentication/auth.action';
import { State } from '../../../../core/data-access/store';
import { RequestLogin } from '../../../../core/model/auth.model';
import { CustomInputFieldComponent } from '../../form/input/custom-input-field.component';
import { ButtonComponent } from '../../ui/button/button.component';
import {email, Field, form, FormField, minLength, required} from "@angular/forms/signals";
import {loginModel} from "../../../../core/model/auth/auth.model";

@Component({
  selector: 'app-signin-form',
  imports: [
    CommonModule,
    ButtonComponent,
    RouterModule,
    FormsModule,
    ReactiveFormsModule,
    CustomInputFieldComponent,
    FormField

  ],
  templateUrl: './signin-form.component.html',
  styles: ``,
})
export class SigninFormComponent {
  showPassword = false;
  private store = inject(Store<State>);
  protected readonly loading = this.store.selectSignal(selectAppProp('loading'));



  loginForm=form(loginModel,(path)=>{
    required(path.email, { message: 'Email is required' });
    email(path.email, { message: 'Invalid email format' });

    required(path.password, { message: 'Password is required' });
    minLength(path.password, 8, { message: 'At least 8 characters' });
  })

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  onSignIn(event:Event) {
    event.preventDefault();
    if (this.loginForm().invalid()) return;
     this.store.dispatch(
       AuthenticationActions.requestLogin({
         request: this.loginForm().value() as RequestLogin,
       }),
     );
    console.log("LOGIN FORM VALUES : ",this.loginForm().value() as RequestLogin)
  }
}
