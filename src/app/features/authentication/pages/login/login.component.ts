import { Component } from '@angular/core';
import { AuthService } from '../../services/authencation.service';
import { NonNullableFormBuilder, Validators } from '@angular/forms';
import { LoginModel } from '../../models/authentication.model';

@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.scss'],
})
export class LoginComponent {
    loginForm = this.formBuilder.group({
        username: ['', Validators.required],
        password: ['', Validators.required],
    });

    constructor(
        private authService: AuthService,
        private formBuilder: NonNullableFormBuilder,
    ) {}

    onSubmit(): void {
        if (this.loginForm.invalid) {
            alert('Please enter username and password');
            return;
        }

        const payload: LoginModel = {
            username: this.loginForm.value.username!,
            password: this.loginForm.value.password!,
        };

        this.authService.login(payload).subscribe({
            next: () => {
                this.loginForm.reset();
            },
            error: () => {
                alert('Invalid username or password');
            },
        });
    }
}
