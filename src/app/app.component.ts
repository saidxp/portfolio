import { Component, ElementRef, HostListener, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { RouterModule, RouterLinkActive, NavigationEnd, Router } from '@angular/router';
import { CommonModule, ViewportScroller } from '@angular/common';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';
import { TechIconComponent } from './visuals/technology-icon.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule, RouterLinkActive, CommonModule, TechIconComponent],
  template: `
    <!-- Skip to content (keyboard accessibility) -->
    <a href="#main-content" class="skip-link">Skip to main content</a>

    <!-- Top Fixed Glass Navigation -->
    <header #siteHeader class="site-header" role="banner">
      <div class="header-inner shell">

        <!-- Brand / Monogram with Live Indicator -->
        <a routerLink="/" class="header-brand" aria-label="Said Oubaaisse — Home">
          <div class="header-avatar-frame">
            <img 
              src="/assets/said-photo.jpeg"
              alt="Said Oubaaisse"
              class="header-avatar-img"
              width="36" 
              height="36"
            />
            <span class="header-live-dot" title="Active & Open to opportunities"></span>
          </div>
          <div class="header-brand-text-group">
            <span class="header-brand-name">Said Oubaaisse</span>
            <span class="header-brand-role">Full-Stack Software Engineer</span>
          </div>
        </a>

        <!-- Desktop Navigation Links: Dedicated pages -->
        <nav class="desktop-nav" aria-label="Main navigation">
          <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}" class="nav-item-link" id="nav-home">Home</a>
          <a routerLink="/projects" routerLinkActive="active" class="nav-item-link" id="nav-projects">Projects</a>
          <a routerLink="/skills" routerLinkActive="active" class="nav-item-link" id="nav-skills">Skills</a>
          <a routerLink="/experience" routerLinkActive="active" class="nav-item-link" id="nav-experience">My Journey</a>
          <a routerLink="/about" routerLinkActive="active" class="nav-item-link" id="nav-about">About</a>
          <a routerLink="/contact" routerLinkActive="active" class="nav-item-link" id="nav-contact">Contact</a>
        </nav>

        <!-- Header Actions -->
        <div class="header-actions-group">
          <a
            href="mailto:aissoulhcen@gmail.com"
            class="header-icon-btn"
            aria-label="Email Said Oubaaisse"
            title="Email Said Oubaaisse"
          >
            <span aria-hidden="true">&#64;</span>
          </a>
          <a
            href="assets/SAID_OUBAAISSE_CV.pdf"
            download="SAID_OUBAAISSE_CV.pdf"
            class="header-resume-btn"
            id="nav-cv-download"
            aria-label="Download CV (PDF)"
            title="Download CV (PDF)"
          >
            <span>CV</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"></path></svg>
          </a>

          <!-- Mobile Hamburger Toggle -->
          <button
            class="mobile-toggle-btn"
            type="button"
            [attr.aria-expanded]="isMenuOpen"
            aria-controls="mobile-nav"
            aria-label="Toggle navigation menu"
            (click)="toggleMenu()"
            id="mobile-menu-toggle"
          >
            <span class="bar-line" [class.open]="isMenuOpen"></span>
            <span class="bar-line" [class.open]="isMenuOpen"></span>
            <span class="bar-line" [class.open]="isMenuOpen"></span>
          </button>
        </div>
      </div>

      <!-- Mobile Navigation Drawer -->
      <div class="mobile-drawer" [class.open]="isMenuOpen" id="mobile-nav">
        <nav class="mobile-nav-links">
          <a routerLink="/" (click)="closeMenu()">Home</a>
          <a routerLink="/projects" (click)="closeMenu()">Projects</a>
          <a routerLink="/skills" (click)="closeMenu()">Skills</a>
          <a routerLink="/experience" (click)="closeMenu()">My Journey</a>
          <a routerLink="/about" (click)="closeMenu()">About</a>
          <a routerLink="/contact" (click)="closeMenu()">Contact</a>
        </nav>
        <div class="mobile-drawer-cta">
          <a
            href="mailto:aissoulhcen@gmail.com"
            class="editorial-btn-primary"
            style="width: 100%; justify-content: center;"
            (click)="closeMenu()"
          >
            Email ↗
          </a>
        </div>
      </div>
    </header>

    <!-- Main Content Shell -->
    <main id="main-content">
      <router-outlet></router-outlet>
    </main>

    <!-- Editorial Site Footer -->
    <footer class="modern-footer" role="contentinfo">
      <div class="shell">
        <div class="footer-top-row">
          <div class="footer-brand-info">
            <div class="footer-brand-title">Said Oubaaisse</div>
            <p class="footer-brand-desc">
              Software engineer building backend services, full-stack applications, real-time systems, and Linux infrastructure with Go, Java, Angular, and PostgreSQL.
            </p>
          </div>

          <div class="footer-links-group">
            <div class="footer-col">
              <div class="footer-heading">PORTFOLIO</div>
              <a routerLink="/projects">Projects &amp; Case Studies</a>
              <a routerLink="/skills">Skills &amp; Capabilities</a>
              <a routerLink="/experience">My Journey</a>
            </div>
            <div class="footer-col">
              <div class="footer-heading">Profile</div>
              <a routerLink="/about">About Said →</a>
              <a routerLink="/experience">My Journey →</a>
            </div>
            <div class="footer-col">
              <div class="footer-heading">CHANNELS</div>
              <a href="https://github.com/saidxp" target="_blank" rel="noopener" class="footer-channel-link">
                <tech-icon name="github"></tech-icon>
                <span>GitHub ↗</span>
              </a>
              <a href="https://www.linkedin.com/in/said-oubaaisse-943617331/" target="_blank" rel="noopener" class="footer-channel-link">
                <tech-icon name="linkedin"></tech-icon>
                <span>LinkedIn ↗</span>
              </a>
              <a href="mailto:aissoulhcen@gmail.com" class="footer-channel-link">
                <tech-icon name="email"></tech-icon>
                <span>Email ↗</span>
              </a>
            </div>
          </div>
        </div>

        <div class="footer-bottom-bar">
          <div>
            <span>© 2026 Said Oubaaisse. Designed with modern editorial discipline.</span>
          </div>
          <div>
            <span class="tech-tag-chip">Rabat · Morocco</span>
          </div>
        </div>
      </div>
    </footer>
  `
})
export class AppComponent implements OnInit, OnDestroy {
  isMenuOpen = false;
  private routerSub?: Subscription;
  @ViewChild('siteHeader', { static: true }) private siteHeader!: ElementRef<HTMLElement>;

  constructor(private router: Router, private viewport: ViewportScroller) { }

  ngOnInit(): void {
    this.viewport.setOffset(() => [0, this.siteHeader.nativeElement.offsetHeight + 12]);
    this.routerSub = this.router.events
      .pipe(filter(e => e instanceof NavigationEnd))
      .subscribe(() => this.closeMenu());
  }

  ngOnDestroy(): void {
    this.routerSub?.unsubscribe();
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu(): void {
    this.isMenuOpen = false;
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeMenu();
  }
}
