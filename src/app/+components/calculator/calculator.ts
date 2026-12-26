import { Component, signal } from '@angular/core';
import { last } from 'rxjs';

@Component({
  imports: [],
  selector: 'app-calculator',
  styleUrl: './calculator.scss',
  templateUrl: './calculator.html',
})
export class Calculator {
  display1=signal('');
  display2=signal('0');
  operatordisplay=signal('');
  digit(newNumber:string){
    this.display2.update(
      lastNumber=>Number(lastNumber+newNumber).toString());
  }
  operator(newOperaitor:string){
    this.display1.set(this.display2());
    this.display2.set('0');
    this.operatordisplay.set(newOperaitor);
  }
  calculate(){
    const Number1=Number(this.display1());
    const Number2=Number(this.display2());
    let Result=0;
    switch(this.operatordisplay())
    {
      case '+':
        Result=Number1+Number2;
        break;
      case '-':
        Result=Number1-Number2;
        break;
      case '*' :
        Result=Number1*Number2;
        break;
      case '/':
        Result=Number1/Number2;
        break;
    }
    this.display2.set(Result.toString());
    this.display1.set('0');
    this.operatordisplay.set('');

  }

}
