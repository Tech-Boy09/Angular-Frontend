import { Component } from '@angular/core';
import { RouterModule, Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { HttpClient } from '@angular/common/http';
import { Auth } from '../../core/auth';
import { environment } from '../../../environment';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-dashboard-layout',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './dashboard-layout.html',
  styleUrls: ['./dashboard-layout.scss']
})
export class DashboardLayout {

  user: any = {
    first_name: '',
    email: '',
    profile_image: ''
  };

  // 🔔 NOTIFICATIONS
  notifications: any[] = [];
  showDropdown = false;

  // 🔥 SIDEBAR CONTROL
  isSidebarVisible = true;
  isDashboard = true;

  notifInterval: any; // ✅ for cleanup

  constructor(
    private router: Router,
    private toastr: ToastrService,
    private auth: Auth,
    private http: HttpClient
  ) {}

  ngOnInit() {

    this.loadUser();
    this.loadNotifications();

    // 🌙 THEME
    const savedMode = localStorage.getItem('mode');

    if (savedMode === 'dark') {
      document.documentElement.classList.add('dark');
    } 
    else if (savedMode === 'light') {
      document.documentElement.classList.remove('dark');
    } 
    else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (prefersDark) {
        document.documentElement.classList.add('dark');
      }
    }

    // 🔁 AUTO REFRESH NOTIFICATIONS
    this.notifInterval = setInterval(() => {
      this.loadNotifications();
    }, 4000);

    // 🔥 SIDEBAR ROUTE LOGIC
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        const currentUrl = this.router.url;

        if (currentUrl === '/dashboard') {
          this.isDashboard = true;
          this.isSidebarVisible = true;
        } else {
          this.isDashboard = false;
          this.isSidebarVisible = false;
        }
      });
  }

  // 🔥 LOAD USER
  loadUser() {
    const token = localStorage.getItem('token');

    this.http.get<any>(`${environment.apiBaseUrl}/api/users/me`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }).subscribe({
      next: (res) => {
        this.user = res;
        localStorage.setItem('user', JSON.stringify(res));
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  // 🔔 LOAD NOTIFICATIONS
  loadNotifications() {
    const token = localStorage.getItem('token');

    this.http.get<any[]>(`${environment.apiBaseUrl}/api/notifications`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }).subscribe({
      next: (data) => {
        this.notifications = data.filter(n => !n.is_read);
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  // 🔔 TOGGLE DROPDOWN (FIXED)
  openNotifications() {
    this.showDropdown = !this.showDropdown;
  }

  // 💬 OPEN CHAT (🔥 NEW)
  openChat(n: any) {

    const token = localStorage.getItem('token');

    // ✅ Mark all as read when opening chat
    this.http.put(`${environment.apiBaseUrl}/api/notifications/read-all`, {}, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }).subscribe();

    this.showDropdown = false;

    this.router.navigate(['/chat'], {
      queryParams: {
        task_id: n.task_id,
        user_id: n.sender_id
      }
    });
  }

  // 🔥 SIDEBAR
  showSidebar() {
    if (!this.isDashboard) {
      this.isSidebarVisible = true;
    }
  }

  hideSidebar() {
    if (!this.isDashboard) {
      this.isSidebarVisible = false;
    }
  }

  // 🌙 THEME
  toggleTheme() {
    const isDark = document.documentElement.classList.contains('dark');

    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('mode', 'light');
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('mode', 'dark');
    }
  }

  // 🚪 LOGOUT
  logout() {
    this.auth.logout();
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    this.toastr.info("You are successfully logged out!");
    this.router.navigate(['/login']);
  }

  // 🧹 CLEANUP
  ngOnDestroy() {
    if (this.notifInterval) {
      clearInterval(this.notifInterval);
    }
  }
}