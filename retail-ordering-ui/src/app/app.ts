<<<<<<< HEAD
import { Component } from '@angular/core';

import { RouterOutlet } from '@angular/router';

import { Navbar } from './components/navbar/navbar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    Navbar
  ],
=======
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
>>>>>>> 8b274f79ed19fb4e8eadb0d54198a05f456a179a
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
<<<<<<< HEAD

}
=======
  protected readonly title = signal('retail-ordering-ui');
}
>>>>>>> 8b274f79ed19fb4e8eadb0d54198a05f456a179a
