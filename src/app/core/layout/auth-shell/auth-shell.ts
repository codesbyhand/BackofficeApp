import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-auth-shell',
  styleUrl: './auth-shell.css',
  template: `<router-outlet /> `,
})
export class AuthShell {}
