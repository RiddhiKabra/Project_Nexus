import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Account } from '../../models/account.model';

@Component({
  selector: 'app-account-card',
  imports: [],
  template:`<div class="card" [class.frozen]="account.status === 'frozen'">
<h3>{{ account.type }}</h3>
<p class="balance">{{ account.balance | currency }}</p>
<button (click)="onViewDetails()">View Details</button>
      @if (account.status === 'active') {
<button class="btn-warn" (click)="requestFreeze.emit(account.id)">
          Freeze Account
</button>
      }
</div>
  `,
  styleUrl: './account-card.component.scss'
})

export class AccountCardComponent {

  @Input({ required: true }) account!: Account;
  @Output() requestFreeze = new EventEmitter<string>();
  @Output() selected = new EventEmitter<Account>();

  onViewDetails() {
  this.selected.emit(this.account);

  }

}
 
