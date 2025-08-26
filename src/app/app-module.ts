import { NgModule, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Clientregistration } from './clientregistration/clientregistration';
import { Clientlogin } from './clientlogin/clientlogin';
import { Mschedule } from './mschedule/mschedule';
import { Home } from './home/home';
import { RouterModule, Routes } from '@angular/router';
import { Clientservice } from './clientservice';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { ViewMeet } from './view-meet/view-meet'
import { Router } from '@angular/router';


const routes: Routes = [
  // Define your routes here, for example:
  { path: '', component:Home },
 // {path:'',redirectTo:'clientregistration',pathMatch:'full'},
  { path: 'clientregistration', component:Clientregistration },
  { path: 'clientlogin', component:Clientlogin },
  { path: 'mschedule', component:Mschedule },
  { path: 'view-meet', component:ViewMeet }
];

@NgModule({
  declarations: [
    App,
    Clientregistration,
    Clientlogin,
    Mschedule,
    Home,
    ViewMeet
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
     RouterModule.forRoot(routes),
     HttpClientModule,
    FormsModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideClientHydration(withEventReplay()),
    Clientservice
  ],
  bootstrap: [App]
})
export class AppModule { }
