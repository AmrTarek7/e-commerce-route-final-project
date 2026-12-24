import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Component, inject, PLATFORM_ID, signal } from '@angular/core';
import { Moon } from '@primeicons/angular/moon';
import { Sun } from '@primeicons/angular/sun';
import { ButtonDirective } from 'primeng/button';

@Component({
  selector: 'app-theme-toggle',
  imports: [ButtonDirective, Sun, Moon],
  templateUrl: './theme-toggle.html',
})
export class ThemeToggle {
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);

  protected readonly isDark = signal(false);

  protected toggleDarkMode(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const html = this.document.documentElement;
    html.classList.toggle('app-dark');
    this.isDark.set(html.classList.contains('app-dark'));
  }
}
