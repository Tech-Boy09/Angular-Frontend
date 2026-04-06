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

// ✅ NEW IMPORTS (IMPORTANT)
import { Chat } from './pages/chat/chat';
// ✅ NEW IMPORT
import { ChatList } from './pages/chat-list/chat-list';
import { ProfileView } from './pages/profile-view/profile-view';

// 👉 If you already have profile/notifications pages, import them
// otherwise we will create later
// import { Profile } from './pages/profile/profile';
// import { Notifications } from './pages/notifications/notifications';

import { authGuard } from './core/auth-guard';
import { DashboardLayout } from './layout/dashboard-layout/dashboard-layout';

export const routes: Routes = [

  // Default
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  // Auth pages
  { path: 'register', component: Register },
  { path: 'login', component: Login },
  { path: 'verify-otp', component: VerifyOtp },

  // 🔥 Layout (Protected + Sidebar)
  {
    path: '',
    component: DashboardLayout,
    canActivate: [authGuard],
    children: [

      { path: 'dashboard', component: Dashboard },
      { path: 'add-task', component: AddTask },
      { path: 'my-tasks', component: MyTasks },
      { path: 'feed', component: Feed },
      { path: 'my-requests', component: MyRequests },
      { path: 'requests', component: Requests },
      { path: 'settings', component: Settings },
      { path: 'profile', component: Profile },

      { path: 'notifications', component: Notifications },

      // ✅ NEW ROUTES (VERY IMPORTANT)
      { path: 'chat', component: Chat },
       { path: 'chat-list', component: ChatList },
      { path: 'profile-view', component: ProfileView },

      // 👉 OPTIONAL (only if you have these pages)
      // { path: 'profile', component: Profile },
      // { path: 'notifications', component: Notifications },

    ]
  }

];