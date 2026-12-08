<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue';
import { contactEmail, content, localeFromPath, type Locale } from './content/site';
import { buildMailto } from './content/contact';
import ContactLinks from './components/ContactLinks.vue';
import TypingTitle from './components/TypingTitle.vue';
import TechnologySection from './components/TechnologySection.vue';
import { about } from './content/about';
import { sitePath } from './content/paths';

const locale = ref<Locale>(localeFromPath(window.location.pathname));
const menuOpen = ref(false);
const t = computed(() => content[locale.value]);
const aboutCopy = computed(() => about[locale.value]);
const serviceIcons = [
  '/01-website-health-check.svg',
  '/02-repair-optimization.svg',
  '/03-website-modernization.svg',
  '/04-website-care.svg',
  '/05-automation-integrations.svg',
  '/06-engineering-support.svg',
].map(sitePath);
let observer: IntersectionObserver | undefined;
function syncDocument() {
  document.documentElement.lang = locale.value;
  document.title = t.value.title;
  let description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
  if (!description) {
    description = document.createElement('meta');
    description.name = 'description';
    document.head.appendChild(description);
  }
  description.content = t.value.description;
}
function syncLocation() {
  locale.value = localeFromPath(window.location.pathname);
  menuOpen.value = false;
  syncDocument();
}
function closeMenu(event: KeyboardEvent) {
  if (event.key === 'Escape' && menuOpen.value) {
    menuOpen.value = false;
    document.querySelector<HTMLButtonElement>('.menu-toggle')?.focus();
  }
}

onMounted(() => {
  syncDocument();
  window.addEventListener('popstate', syncLocation);
  document.addEventListener('keydown', closeMenu);
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer?.unobserve(entry.target);
    }
  }), { threshold: 0.04, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('main > section, .service, .steps').forEach(element => {
    element.classList.add('reveal');
    observer?.observe(element);
  });
});
onUnmounted(() => {
  observer?.disconnect();
  window.removeEventListener('popstate', syncLocation);
  document.removeEventListener('keydown', closeMenu);
});

function switchLocale(next: Locale) {
  locale.value = next;
  window.history.pushState({}, '', sitePath(next === 'en' ? 'en/' : '') + window.location.hash);
  syncDocument();
  menuOpen.value = false;
}
function submit(event: Event) {
  event.preventDefault();
  const data = new FormData(event.target as HTMLFormElement);
  window.location.href = buildMailto(contactEmail, {
    name: String(data.get('name') || ''),
    company: String(data.get('company') || ''),
    website: String(data.get('website') || ''),
    problem: String(data.get('problem') || ''),
  });
}
</script>

<template>
  <div class="site-shell">
    <header class="site-header">
      <a class="brand" :href="sitePath(locale === 'en' ? 'en/' : '')" aria-label="monkeyforge.dev">
        <img :src="sitePath('monkeyforge_transparent_logo.png')" alt="" width="1254" height="1254" />
        <span class="brand-name">monkey<span>forge.dev</span></span>
      </a>
      <button class="menu-toggle" :aria-expanded="menuOpen" aria-controls="main-nav" @click="menuOpen = !menuOpen">
        <span></span><span></span><span></span>
        <span class="sr-only">{{ locale === 'es' ? 'Menú' : 'Menu' }}</span>
      </button>
      <nav id="main-nav" :class="['nav', { open: menuOpen }]" :aria-label="locale === 'es' ? 'Navegación principal' : 'Main navigation'">
        <a href="#services" @click="menuOpen=false">{{ t.nav[0] }}</a>
        <a href="#approach" @click="menuOpen=false">{{ t.nav[1] }}</a>
        <a href="#about" @click="menuOpen=false">{{ aboutCopy.label }}</a>
        <a href="#contact" @click="menuOpen=false">{{ t.nav[3] }}</a>
        <div class="locale-switch">
          <button :class="{active:locale==='es'}" :aria-pressed="locale==='es'" aria-label="Español" title="Español" @click="switchLocale('es')">
            <svg viewBox="0 0 30 20" aria-hidden="true"><path fill="#aa151b" d="M0 0h30v20H0z"/><path fill="#f1bf00" d="M0 5h30v10H0z"/><g transform="translate(8 8)"><path fill="#aa151b" d="M0 0h4v4a2 2 0 0 1-4 0Z"/><path fill="#f1bf00" d="M1 1h2v2H1z"/><path fill="#d6a54b" d="M-1-2h6v2h-6z"/><path stroke="#eee" stroke-width=".6" d="M-1 1v4m6-4v4"/></g></svg>
          </button>
          <button :class="{active:locale==='en'}" :aria-pressed="locale==='en'" aria-label="English" title="English" @click="switchLocale('en')">
            <svg viewBox="0 0 60 30" aria-hidden="true">
              <defs><clipPath id="uk-flag-clip"><path d="M0 0h60v30H0z"/></clipPath></defs>
              <g clip-path="url(#uk-flag-clip)">
                <path fill="#012169" d="M0 0h60v30H0z"/>
                <path stroke="#fff" stroke-width="6" d="m0 0 60 30M60 0 0 30"/>
                <path fill="#c8102e" d="m0 0 30 15h-4L0 2zm30 15L60 0v2L34 15zm0 0 30 15h-4L30 17zm0 0L0 30v-2l26-13z"/>
                <path stroke="#fff" stroke-width="10" d="M30 0v30M0 15h60"/>
                <path stroke="#c8102e" stroke-width="6" d="M30 0v30M0 15h60"/>
              </g>
            </svg>
          </button>
        </div>
      </nav>
    </header>
    <main id="main">
      <section class="hero">
        <div>
          <h1><TypingTitle :key="locale" :text="t.heroTitle"
            :pause-label="locale === 'es' ? 'Pausar animación del título' : 'Pause title animation'"
            :play-label="locale === 'es' ? 'Reanudar animación del título' : 'Resume title animation'" /></h1>
          <p class="lede">{{ t.heroText }}</p>
          <div class="hero-actions">
            <a class="button button-primary" href="#contact">{{ t.primary }}</a>
            <a class="text-link" href="#services">{{ t.secondary }}</a>
          </div>
        </div>
        <div class="hero-mark"><img class="hero-logo" :src="sitePath('MonkeyForgeImage2.png')" alt="MonkeyForge" width="1672" height="941" fetchpriority="high" /></div>
      </section>
      <section id="services" class="section services">
        <div class="section-heading"><h2>{{ t.servicesTitle }}</h2><p>{{ t.servicesText }}</p></div>
        <div class="service-grid">
          <article v-for="(service, index) in t.services" :key="service[0]" class="service">
            <div class="service-heading">
              <div class="service-title">
                <span class="service-number" aria-hidden="true">{{ service[0] }}</span>
                <h3>{{ service[1] }}</h3>
              </div>
              <img class="service-icon" :src="serviceIcons[index]" alt="" width="44" height="44" loading="lazy" />
            </div>
            <p>{{ service[2] }}</p>
          </article>
        </div>
      </section>
      <TechnologySection :locale="locale" />
      <section id="approach" class="section approach">
        <div class="section-heading"><h2>{{ t.approachTitle }}</h2></div>
        <ol class="steps" :aria-label="locale === 'es' ? 'Proceso de trabajo' : 'Our process'">
          <li v-for="(step, index) in t.steps" :key="step[0]" class="step" :style="{ '--step-index': index }">
            <span class="step-node" aria-hidden="true">{{ step[0] }}</span>
            <div><h3>{{ step[1] }}</h3><p>{{ step[2] }}</p></div>
          </li>
        </ol>
        <p class="scope-note">{{ locale==='es' ? 'La revisión inicial es gratuita y limitada. La implementación se cotiza según alcance.' : 'The initial review is free and limited. Implementation is quoted according to scope.' }}</p>
      </section>
      <section id="about" class="section about" aria-labelledby="about-title">
        <div class="about-intro">
          <h2 id="about-title">{{ aboutCopy.label }}</h2>
        </div>
        <div class="about-detail">
          <p class="about-lead">{{ t.aboutText }}</p>
          <p>{{ aboutCopy.description }}</p>
        </div>
        <dl class="about-principles">
          <div v-for="principle in aboutCopy.principles" :key="principle[0]">
            <dt>{{ principle[0] }}</dt>
            <dd>{{ principle[1] }}</dd>
          </div>
        </dl>
      </section>
      <section id="contact" class="section contact">
        <div class="contact-heading">
          <h2>{{ t.contactTitle }}</h2><p>{{ t.contactText }}</p>
          <div class="contact-links">
            <ContactLinks :locale="locale" />
          </div>
        </div>
        <form class="contact-form" @submit="submit">
          <label>{{ t.form[0] }}<input name="name" autocomplete="name" required /></label>
          <label>{{ t.form[1] }}<input name="company" autocomplete="organization" required /></label>
          <label>{{ t.form[2] }}<input name="website" type="url" placeholder="https://" /></label>
          <label class="full">{{ t.form[3] }}<textarea name="problem" rows="5" required></textarea></label>
          <button class="button button-light" type="submit">{{ t.submit }}</button>
        </form>
      </section>
    </main>
    <footer class="footer">
      <div><a class="footer-brand" :href="sitePath(locale === 'en' ? 'en/' : '')">monkey<span>forge.dev</span></a></div>
      <div class="footer-right">
        <div class="footer-links">
          <ContactLinks :locale="locale" />
          <a :href="sitePath(locale === 'en' ? '' : 'en/')">{{ locale === 'en' ? 'Leer en español' : 'Read in English' }}</a>
        </div>
        <p>{{ t.privacy }}</p><small>© {{ new Date().getFullYear() }} monkeyforge.dev · Guatemala</small>
      </div>
    </footer>
  </div>
</template>
