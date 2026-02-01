import { Component } from '@angular/core';
import { Account } from '../../models/account.model';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-dash-board',
  imports: [CurrencyPipe],
  templateUrl: './dash-board.html',
  styleUrl: './dash-board.scss',
})
export class DashBoard {
  accounts : Account[] = [
    {
      id:'01',
      balance:1000,
      accountNumber:'123',
      status:'active',
      type:'CreditCard'
    },
    {
      id:'02',
      balance:2000,
      accountNumber:'456',
      status:'frozen',
      type:'Checking'
    },
    {
      id:'03',
      balance:3000,
      accountNumber:'789',
      status:'active',
      type:'Savings'
    }
  ];

}
