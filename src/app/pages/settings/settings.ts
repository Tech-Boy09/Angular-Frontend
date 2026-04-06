import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './settings.html',
  styleUrls: ['./settings.scss']
})
export class Settings {

  user = {
    first_name: '',
    email: ''
  };

  mode = 'light';

  ngOnInit() {
    const savedUser = JSON.parse(localStorage.getItem('user') || '{}');
    this.user = savedUser;

    // 🔥 LOAD THEME COLOR
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      document.documentElement.style.setProperty('--primary-color', savedTheme);
    }

    // 🔥 LOAD MODE
    const savedMode = localStorage.getItem('mode');
    if (savedMode) {
      this.mode = savedMode;
      this.applyMode(savedMode);
    }
  }

  // ✅ PROFILE UPDATE
  updateProfile() {
    localStorage.setItem('user', JSON.stringify(this.user));
    alert("Profile Updated ✅");
  }

  // ✅ COLOR CHANGE (preset + custom dono ke liye same function)
  changeTheme(color: string) {
    document.documentElement.style.setProperty('--primary-color', color);
    localStorage.setItem('theme', color);
  }

  // 🔥 NEW: CUSTOM COLOR PICKER HANDLE
  onCustomColor(event: any) {
    const color = event.target.value;
    this.changeTheme(color);
  }

  // 🔥 MODE CHANGE
  changeMode(mode: string) {
    this.mode = mode;
    localStorage.setItem('mode', mode);
    this.applyMode(mode);
  }

  // 🔥 APPLY MODE
  applyMode(mode: string) {

    if (mode === 'dark') {
      document.documentElement.classList.add('dark');
    } 
    else if (mode === 'light') {
      document.documentElement.classList.remove('dark');
    } 
    else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

      if (prefersDark) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }

  }

}