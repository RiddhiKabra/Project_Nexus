import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavBar } from './components/nav-bar/nav-bar';
import { SideBar } from './components/side-bar/side-bar';
import { DashBoard } from './pages/dash-board/dash-board';
import { AccountCard } from './components/account-card/account-card';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,SideBar,NavBar,DashBoard,AccountCard],
  templateUrl:'./app.html',
    styles: [`     .nexus-container {    
       font-family: 'Segoe UI', 
       sans-serif;     
         padding: 20px;      
          background-color: #f4f7f6;     
            min-height: 100vh;     }   `],
  standalone: true
})
export class App {
  protected readonly title = signal('project-nexus');
}
