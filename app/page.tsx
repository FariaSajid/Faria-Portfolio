@import "tailwindcss";

/* ============================================================================
   DESIGN TOKENS — girly-coder palette
   Light mode = soft chalk paper with rose/pink/teal ink
   Dark mode  = deep plum-velvet "night code editor" with the same ink family
   ============================================================================ */

:root {
  --color-chalk: #f6f1ec;
  --color-chalk-warm: #efe6de;
  --color-plum: #3a1f37;
  --color-plum-deep: #241221;
  --color-thulian: #de6fa1;
  --color-thulian-soft: #f0a8c4;
  --color-dusty-rose: #c48793;
  --color-rosewood: #6b3247;
  --color-burgundy: #7a2340;
  --color-teal: #3f7f74;
  --color-teal-soft: #6fada0;
  --color-brook: #6a8f5c;
  --color-misty: #b9c6d6;
  --color-amaranth: #a13d63;

  --background: var(--color-chalk);
  --background-elevated: var(--color-chalk-warm);
  --foreground: var(--color-plum);
  --foreground-muted: #6b5568;
  --accent: var(--color-thulian);
  --accent-soft: var(--color-thulian-soft);
  --accent-secondary: var(--color-teal);
  --border-color: #e0d2cf;
  --card-bg: #fffdfb;
  --editor-bg: #2f1a2c;
  --editor-fg: #f2e6ec;
}

.dark {
  --background: var(--color-plum-deep);
  --background-elevated: #2c1729;
  --foreground: var(--color-chalk);
  --foreground-muted: #cbb9c6;
  --accent: var(--color-thulian-soft);
  --accent-soft: var(--color-thulian);
  --accent-secondary: var(--color-teal-soft);
  --border-color: #4a2e46;
  --card-bg: #331c30;
  --editor-bg: #1c0f1a;
  --editor-fg: #f2e6ec;

  /* These "ink" colors were tuned for light backgrounds — on their own
     they're too dark/low-contrast to read on the dark plum background.
     Re-pointing them to lighter tints here means every component that
     uses e.g. text-teal or text-rosewood automatically stays legible in
     dark mode, without needing a dark: override at every usage site. */
  --color-teal: #7bbdb0;
  --color-rosewood: #e0aebd;
  --color-burgundy: #e08aa8;
  --color-brook: #9cce8a;
  --color-amaranth: #e097b5;
}

@theme inline {
  --color-background: var(--background);
  --color-background-elevated: var(--background-elevated);
  --color-foreground: var(--foreground);
  --color-foreground-muted: var(--foreground-muted);
  --color-accent: var(--accent);
  --color-accent-soft: var(--accent-soft);
  --color-accent-secondary: var(--accent-secondary);
  --color-border: var(--border-color);
  --color-card: var(--card-bg);
  --color-editor-bg: var(--editor-bg);
  --color-editor-fg: var(--editor-fg);

  --color-thulian: var(--color-thulian);
  --color-dusty-rose: var(--color-dusty-rose);
  --color-rosewood: var(--color-rosewood);
  --color-burgundy: var(--color-burgundy);
  --color-teal: var(--color-teal);
  --color-brook: var(--color-brook);
  --color-misty: var(--color-misty);
  --color-amaranth: var(--color-amaranth);

  --font-display: var(--font-fraunces);
  --font-sans: var(--font-manrope);
  --font-mono: var(--font-jetbrains);
}

* {
  border-color: var(--color-border);
}

html {
  scroll-behavior: smooth;
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}

body {
  background: var(--background);
  color: var(--foreground);
  font-family: var(--font-sans);
  transition: background-color 0.3s ease, color 0.3s ease;
}

/* Visible keyboard focus ring everywhere — accessibility */
a:focus-visible,
button:focus-visible,
input:focus-visible,
textarea:focus-visible {
  outline: 2px solid var(--color-thulian);
  outline-offset: 3px;
  border-radius: 4px;
}

/* Skip link for screen-reader / keyboard users */
.skip-link {
  position: absolute;
  left: -9999px;
  top: 1rem;
  z-index: 100;
  background: var(--color-thulian);
  color: white;
  padding: 0.75rem 1.25rem;
  border-radius: 0.5rem;
  font-weight: 600;
}
.skip-link:focus {
  left: 1rem;
}

/* Stitched / crochet-thread dashed border used on signature elements */
.stitched-border {
  border: 2px dashed var(--color-dusty-rose);
}

/* Custom scrollbar, subtle and on-brand */
::-webkit-scrollbar {
  width: 10px;
}
::-webkit-scrollbar-track {
  background: var(--background);
}
::-webkit-scrollbar-thumb {
  background: var(--color-dusty-rose);
  border-radius: 999px;
}

@keyframes blink-caret {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0;
  }
}
.caret-blink {
  animation: blink-caret 1s step-end infinite;
}

@keyframes float-thread {
  0%,
  100% {
    transform: translateY(0) rotate(0deg);
  }
  50% {
    transform: translateY(-12px) rotate(3deg);
  }
}
.float-thread {
  animation: float-thread 6s ease-in-out infinite;
}
