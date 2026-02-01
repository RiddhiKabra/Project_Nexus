export interface Account{
    id:string;
    balance: number;
    accountNumber: string;
    status: 'active'|'frozen';
    type:'Savings'|'Checking'|'CreditCard';
}