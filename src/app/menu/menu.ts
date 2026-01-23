import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SearchService } from '../shared/services/search.service';
import { AlertService } from '../shared/services/alert.service';
import { AuthComponent } from "../shared/auth/auth.component";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-menu',
  imports: [AuthComponent,CommonModule],
  templateUrl: './menu.html',
  styleUrl: './menu.scss'
})
export class Menu implements OnInit {

  searchToggler: boolean = false;
  authToken: string | null = null;
  userId: number | null = null;

  constructor(private searchToggleService: SearchService, private alertService: AlertService) { }

  ngOnInit(): void {
    this.checkAuthToken();
    this.searchToggleService.searchToggler$.subscribe(value => {
      this.searchToggler = value;
    });
  }

  checkAuthToken(): void {
    if (this.isBrowser()) {
      this.authToken = localStorage.getItem('authToken');
    }
  }
  logout(): void {
    if (this.isBrowser()) {
      localStorage.removeItem('authValue');
      localStorage.removeItem('posId');
      localStorage.removeItem('userEmail');
      localStorage.removeItem('userId');
      localStorage.removeItem('userRole');
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');

      this.authToken = null;
      this.userId = null;

      this.alertService.showAlert('Logged out', 'You have been logged out successfully.', 'success')
        .then(() => {
          window.location.reload();
        });
    }
  }

  isBrowser(): boolean {
    return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
  }
}
