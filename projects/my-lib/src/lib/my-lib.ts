import { Component, input, Input } from '@angular/core';

@Component({
  selector: 'lib-my-lib',
  imports: [],
  templateUrl: "my-lib.html",
  styles: ``,
})
export class MyLib {
  x = input(5);
}
