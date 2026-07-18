import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HttpClientModule } from '@angular/common/http';
import { HTTP_INTERCEPTORS_PROVIDERS } from './core/services/http-interceptors/http-interceptors';

@NgModule({
    declarations: [AppComponent],
    imports: [AppRoutingModule, BrowserModule, HttpClientModule],
    providers: [HTTP_INTERCEPTORS_PROVIDERS],
    bootstrap: [AppComponent],
})
export class AppModule {}
