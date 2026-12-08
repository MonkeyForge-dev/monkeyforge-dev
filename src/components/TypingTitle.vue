<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue';

const props = defineProps<{ text: string; pauseLabel: string; playLabel: string }>();
const letters = computed(() => Array.from(props.text));
const visible = ref(letters.value.length);
const animated = ref(false);
const paused = ref(false);
let deleting = false;
let timer: ReturnType<typeof setTimeout> | undefined;
let media: MediaQueryList | undefined;
let observer: IntersectionObserver | undefined;
let inView = true;
const element = ref<HTMLElement>();
const textElement = ref<HTMLElement>();
const caretStyle = ref({ left: '0px', top: '0px', height: '0px' });
let resizeObserver: ResizeObserver | undefined;

async function positionCaret() {
  await nextTick();
  const container = element.value;
  const character = textElement.value?.children[visible.value - 1];
  if (!container || !character) return;
  const range = document.createRange();
  range.selectNodeContents(character);
  const rects = range.getClientRects();
  const rect = rects[rects.length - 1];
  if (!rect) return;
  const bounds = container.getBoundingClientRect();
  const height = parseFloat(getComputedStyle(container).fontSize) * .72;
  caretStyle.value = {
    left: (rect.right - bounds.left + 3) + 'px',
    top: (rect.top - bounds.top + (rect.height - height) / 2) + 'px',
    height: height + 'px',
  };
}
watch(visible, positionCaret);

function stop() { clearTimeout(timer); }
function tick() {
  stop();
  if (!animated.value || paused.value || !inView || document.hidden) return;
  if (deleting) {
    visible.value = Math.max(0, visible.value - 1);
    if (visible.value === 0) { deleting = false; timer = setTimeout(tick, 450); return; }
  } else {
    visible.value = Math.min(letters.value.length, visible.value + 1);
    if (visible.value === letters.value.length) { deleting = true; timer = setTimeout(tick, 6500); return; }
  }
  timer = setTimeout(tick, deleting ? 24 : 48);
}
function preferenceChanged() {
  stop();
  animated.value = !media?.matches;
  visible.value = animated.value ? 0 : letters.value.length;
  deleting = false;
  if (animated.value) timer = setTimeout(tick, 350);
}
function toggle() {
  paused.value = !paused.value;
  if (paused.value) stop(); else tick();
}
function visibilityChanged() { if (document.hidden) stop(); else tick(); }
onMounted(() => {
  if ('ResizeObserver' in window && element.value) {
    resizeObserver = new ResizeObserver(positionCaret);
    resizeObserver.observe(element.value);
  }
  media = window.matchMedia('(prefers-reduced-motion: reduce)');
  media.addEventListener('change', preferenceChanged);
  document.addEventListener('visibilitychange', visibilityChanged);
  if ('IntersectionObserver' in window && element.value) {
    observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) tick(); else stop();
    });
    observer.observe(element.value);
  }
  preferenceChanged();
});
onUnmounted(() => {
  stop();
  observer?.disconnect();
  resizeObserver?.disconnect();
  media?.removeEventListener('change', preferenceChanged);
  document.removeEventListener('visibilitychange', visibilityChanged);
});
</script>

<template>
  <span ref="element" class="typing-title">
    <span class="sr-only">{{ text }}</span>
    <span ref="textElement" aria-hidden="true" class="typing-letters"><span
      v-for="(letter, index) in letters" :key="index"
      :class="{ 'typing-hidden': index >= visible }"
    >{{ letter }}</span></span>
    <span v-if="animated && !paused && visible > 0" class="typing-cursor" :style="caretStyle" aria-hidden="true"></span>
    <button v-if="animated" class="typing-toggle" type="button" :aria-label="paused ? playLabel : pauseLabel" @click="toggle">
      <svg v-if="!paused" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6v12M16 6v12" /></svg>
      <svg v-else viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 10 7-10 7Z" /></svg>
    </button>
  </span>
</template>
