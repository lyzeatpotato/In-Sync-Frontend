import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environment';
import { User, UserResources } from '../models/user.model';
import { tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class UserService {
  private http = inject(HttpClient);

  userProfile = signal<User | null>(null);
  userResources = signal<UserResources | null>(null);

  getProfile() {
    return this.http.get<User>(`${environment.apiUrl}/user/profile`).pipe(
      tap(profile => this.userProfile.set(profile))
    );
  }

  getResources() {
    return this.http.get<UserResources>(`${environment.apiUrl}/user/resources`).pipe(
      tap(resources => this.userResources.set(resources))
    );
  }
  
  bindPartner(inviteCode: string) {
    return this.http.post(`${environment.apiUrl}/user/bind-partner`, { invite_code: inviteCode });
  }
}
