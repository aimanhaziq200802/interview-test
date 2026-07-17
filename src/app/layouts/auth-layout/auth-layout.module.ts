import { NgModule } from '@angular/core';
import { AuthLayoutComponent } from './auth-layout.component';
import { AppRoutingModule } from 'src/app/app-routing.module';
import { RouterModule, RouterOutlet } from '@angular/router';
import { AUTH_LAYOUT_ROUTES } from './auth-layout.routing';
import { AuthenticationModule } from 'src/app/features/authentication/authentication.module';

@NgModule({
    declarations: [AuthLayoutComponent],
    imports: [AuthenticationModule, RouterModule.forChild(AUTH_LAYOUT_ROUTES), RouterOutlet],
    exports: [RouterModule],
})
export class AuthLayoutModule {}
