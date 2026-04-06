import { Routes } from '@angular/router';

import { Register } from './pages/register/register';
import { Login } from './pages/login/login';
import { Dashboard } from './pages/dashboard/dashboard';
import { VerifyOtp } from './pages/verify-otp/verify-otp';
import { AddTask } from './pages/add-task/add-task';
import { MyTasks } from './pages/my-tasks/my-tasks';
import { Feed } from './pages/feed/feed';
import { MyRequests } from './pages/my-requests/my-requests';
import { Requests } from './pages/requests/requests';
import { Settings } from './pages/settings/settings';
import { Profile } from './pages/profile/profile';
import { Notifications } from './pages/notifications/notifications';

import { Chat } from './pages/chat/chat';
import { ProfileView } from './pages/profile-view/profile-view';

import { authGuard } from './core/auth-guard';
import { DashboardLayout } from './layout/dashboard-layout/dashboard-layout';

export const routes: Routes = [

  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'register', component: Register },
  { path: 'login', component: Login },
  { path: 'verify-otp', component: VerifyOtp },

  {
    path: '',
    component: DashboardLayout,
    canActivate: [authGuard],
    children: [

      { path: 'dashboard', component: Dashboard },
      {
        path: 'add-task',
        loadComponent: () =>
        import('./pages/add-task/add-task').then(m => m.AddTask)
},
      { path: 'my-tasks', component: MyTasks },
      { path: 'feed', component: Feed },
      { path: 'my-requests', component: MyRequests },
      { path: 'requests', component: Requests },
      { path: 'settings', component: Settings },
      { path: 'profile', component: Profile },

      { path: 'notifications', component: Notifications },

      { path: 'chat', component: Chat },
      { path: 'profile-view', component: ProfileView },
    
    ]
  }

];