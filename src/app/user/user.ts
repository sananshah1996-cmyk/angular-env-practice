import { Component, Input, Output, EventEmitter, output} from '@angular/core';
import { DUMMY_USERS} from '../dummy-users';
import type { User } from './user.model';
import { Card } from '../shared/card/card';

@Component({
  selector: 'app-user',
  styleUrls: ['./user.css'],
  templateUrl: './user.html',
  imports: [Card],
})
export class UserComponent{
  // The user input property represents the user data passed to this component.
  @Input({ required: true }) user!: User;

  // The selected input property indicates whether this user is currently selected.
  @Input() selected!: boolean;

  // The selectedUser output property emits the ID of the selected user.
  @Output() selectedUser = new EventEmitter<string>();

  // Returns the path to the user's avatar image.
  get imagePath(): string {
    return `assets/users/${this.user.avatar}`;
  }

  // Emits the ID of the selected user when called.
  onSelectUser(){
    this.selectedUser.emit(this.user.id);
  }

}
 