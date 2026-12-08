<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import type { Locale } from '../content/site';
import { sitePath } from '../content/paths';
import { technologyCopy, technologyGroups } from '../content/technology';

defineProps<{ locale: Locale }>();
const groupsElement = ref<HTMLElement>();
let observer: IntersectionObserver | undefined;
onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-in-view');
      observer?.unobserve(entry.target);
    }
  }), { threshold: .08, rootMargin: '0px 0px -24px 0px' });
  groupsElement.value?.querySelectorAll('.technology-group').forEach(group => {
    group.classList.add('group-reveal');
    observer?.observe(group);
  });
});
onUnmounted(() => observer?.disconnect());
</script>

<template>
  <section id="technology" class="section technology" aria-labelledby="technology-title">
    <div class="section-heading">
      <h2 id="technology-title">{{ technologyCopy[locale].heading }}</h2>
      <p>{{ technologyCopy[locale].description }}</p>
    </div>
    <div ref="groupsElement" class="technology-groups">
      <div v-for="(group, index) in technologyGroups" :key="group.id" class="technology-group" :style="{ '--group-delay': (index % 2) * 100 + 'ms' }">
        <h3 :id="'technology-' + group.id">{{ group.label[locale] }}</h3>
        <p>{{ group.description[locale] }}</p>
        <ul class="technology-list" :aria-labelledby="'technology-' + group.id">
          <li v-for="technology in group.technologies" :key="technology.name">
            <span v-if="technology.icon" class="technology-icon" aria-hidden="true"
              :style="{ '--technology-icon': 'url(' + sitePath('technology/' + technology.icon + '.svg') + ')' }"></span>
            <span>{{ technology.name }}</span>
          </li>
        </ul>
      </div>
    </div>
    <p class="technology-closing">{{ technologyCopy[locale].closing }}</p>
  </section>
</template>

<style scoped>
.technology-groups {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 48px 64px;
  margin-top: 56px;
}
.technology-group {
  min-width: 0;
  padding-top: 24px;
  border-top: 1px solid var(--line);
  transition: opacity .65s var(--ease) var(--group-delay, 0ms), transform .65s var(--ease) var(--group-delay, 0ms), border-color .25s;
}
.group-reveal { opacity: 0; transform: translateY(20px); }
.group-reveal.is-in-view { opacity: 1; transform: none; }
.technology-group h3 { margin: 0 0 14px; }
.technology-group p { color: var(--muted); margin: 0; max-width: 60ch; }
.technology-list { display: flex; flex-wrap: wrap; gap: 16px 24px; list-style: none; padding: 0; margin: 24px 0 0; }
.technology-list li { display: inline-flex; align-items: center; gap: 10px; font-size: 1rem; color: var(--text); transition: color .25s, transform .3s var(--ease); }
@media (hover: hover) {
  .technology-group:hover { border-color: var(--mint); }
  .technology-list li:hover { color: var(--mint); transform: translateY(-2px); }
}
.technology-icon {
  display: inline-block;
  width: 24px;
  height: 24px;
  flex: 0 0 24px;
  background-color: currentColor;
  -webkit-mask: var(--technology-icon) center / contain no-repeat;
  mask: var(--technology-icon) center / contain no-repeat;
}
.technology-closing { max-width: 72ch; color: var(--muted); margin: 52px 0 0; }
@media (max-width: 1024px) {
  .technology-groups { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 36px; }
}
@media (max-width: 640px) {
  .technology-groups { grid-template-columns: 1fr; gap: 32px; margin-top: 36px; }
  .technology-closing { margin-top: 36px; }
  .technology-group { --group-delay: 0ms !important; }
}
@media (prefers-reduced-motion: reduce) {
  .group-reveal { opacity: 1; transform: none; }
  .technology-list li:hover { transform: none; }
}
</style>
