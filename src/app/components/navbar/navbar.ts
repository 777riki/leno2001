import { Component, OnInit, signal, WritableSignal } from '@angular/core';
import { RouterLink } from '@angular/router';

declare global {
  interface Window {
    bootstrap: any;
  }
}


@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit {

  currentYear: WritableSignal<number> = signal<number>(0);

  ngOnInit(): void {
    window.scroll(0,0);
    this.currentYear.set(new Date().getFullYear());
  }

  closeNavbar() {
    const navbar = document.getElementById('navbarNavDropdown');

    if (navbar && navbar.classList.contains('show')) {
      const bsCollapse =
        window.bootstrap.Collapse.getInstance(navbar) ||
        new window.bootstrap.Collapse(navbar, { toggle: false });

      bsCollapse.hide();
    }
  }
}