import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'prac-3';


  // HTML
  // <!-- window.load -->
  // <!-- window.ready() -->
  a = [1, 2, 3, 4, 5];

  ngOnInit() {
    // console.log(1 < 2 < 3); // Only boolean, number, string applicable
    // console.log(3 > 2 > 1);

    const obj = { val: 10 }; //
    obj.val = 23;
    // console.log(obj);

    let val = this.a.some((s) => s > 6);
    console.log(val); // false

    let fil = this.a.filter((s) => s > 6);
    console.log(fil); // [] empty array

    let fin = this.a.find((s) => console.log(s));
    console.log(fin); // 1 to 5 and undefine

  }

}
