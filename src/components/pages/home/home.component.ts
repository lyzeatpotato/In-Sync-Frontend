import { Component, ChangeDetectionStrategy, inject, OnInit } from '@angular/core';
import { UserService } from '../../../services/user.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent implements OnInit {
  private userService = inject(UserService);
  
  userProfile = this.userService.userProfile;

  ngOnInit() {
    this.userService.getProfile().subscribe();
  }
}
