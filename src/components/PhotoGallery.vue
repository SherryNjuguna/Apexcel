<script setup>
import { ref, computed, watch, nextTick, onBeforeUnmount } from "vue";

const props = defineProps({
  // [{ src, thumb, width, height, alt }]
  photos: { type: Array, required: true },
});

const openIndex = ref(null);
const isOpen = computed(() => openIndex.value !== null);
const current = computed(() => (isOpen.value ? props.photos[openIndex.value] : null));
const closeBtn = ref(null);
let opener = null; // thumbnail that opened the lightbox, so focus can return to it

const open = (i, e) => {
  opener = e?.currentTarget ?? null;
  openIndex.value = i;
};
const close = () => {
  openIndex.value = null;
};
const step = (d) => {
  openIndex.value = (openIndex.value + d + props.photos.length) % props.photos.length;
};

const onKey = (e) => {
  if (e.key === "Escape") close();
  else if (e.key === "ArrowRight") step(1);
  else if (e.key === "ArrowLeft") step(-1);
};

// swipe on touch screens
let startX = null;
const onTouchStart = (e) => (startX = e.touches[0].clientX);
const onTouchEnd = (e) => {
  if (startX === null) return;
  const dx = e.changedTouches[0].clientX - startX;
  if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
  startX = null;
};

watch(isOpen, async (val) => {
  if (val) {
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    await nextTick();
    closeBtn.value?.focus();
  } else {
    document.body.style.overflow = "";
    window.removeEventListener("keydown", onKey);
    opener?.focus();
  }
});

onBeforeUnmount(() => {
  document.body.style.overflow = "";
  window.removeEventListener("keydown", onKey);
});
</script>

<template>
  <div>
    <!-- Grid keeps every photo's real proportions (portrait + landscape mix) -->
    <ul class="gallery-grid">
      <li v-for="(p, i) in photos" :key="p.src">
        <button
          type="button"
          class="thumb"
          :aria-label="`Open photo ${i + 1} of ${photos.length}`"
          @click="open(i, $event)"
        >
          <img
            :src="p.thumb"
            :alt="p.alt"
            :width="p.width"
            :height="p.height"
            loading="lazy"
            decoding="async"
          />
        </button>
      </li>
    </ul>

    <Teleport to="body">
      <div
        v-if="isOpen"
        class="lightbox"
        role="dialog"
        aria-modal="true"
        aria-label="Photo viewer"
        @click.self="close"
        @touchstart.passive="onTouchStart"
        @touchend.passive="onTouchEnd"
      >
        <button ref="closeBtn" class="lb-btn lb-close" aria-label="Close photo viewer" @click="close">
          &times;
        </button>
        <button class="lb-btn lb-prev" aria-label="Previous photo" @click="step(-1)">&#8249;</button>

        <figure class="lb-figure">
          <img :key="current.src" :src="current.src" :alt="current.alt" class="lb-img" />
          <figcaption class="lb-count">{{ openIndex + 1 }} / {{ photos.length }}</figcaption>
        </figure>

        <button class="lb-btn lb-next" aria-label="Next photo" @click="step(1)">&#8250;</button>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
.gallery-grid {
  list-style: none;
  margin: 0;
  padding: 0;
  columns: 3;
  column-gap: 1rem;
}
.gallery-grid li {
  break-inside: avoid;
  margin-bottom: 1rem;
}

.thumb {
  display: block;
  width: 100%;
  padding: 0;
  border: 0;
  border-radius: 14px;
  overflow: hidden;
  cursor: zoom-in;
  background: #e9eef5;
  box-shadow: 0 6px 18px rgba(12, 42, 82, 0.12);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.thumb img {
  display: block;
  width: 100%;
  height: auto;
  transition: transform 0.5s ease;
}
.thumb:hover,
.thumb:focus-visible {
  transform: translateY(-4px);
  box-shadow: 0 12px 28px rgba(12, 42, 82, 0.22);
}
.thumb:hover img {
  transform: scale(1.04);
}
.thumb:focus-visible {
  outline: 3px solid rgb(20, 101, 167);
  outline-offset: 3px;
}

/* ===== Lightbox ===== */
.lightbox {
  position: fixed;
  inset: 0;
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 3.5rem 4rem 1.5rem;
  background: rgba(6, 18, 40, 0.94);
  animation: lb-in 0.25s ease-out;
}
@keyframes lb-in {
  from { opacity: 0; }
  to   { opacity: 1; }
}
.lb-figure {
  margin: 0;
  max-width: 100%;
  max-height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
}
.lb-img {
  max-width: 100%;
  max-height: calc(100vh - 9rem);
  object-fit: contain;
  border-radius: 8px;
  animation: lb-img-in 0.3s ease-out;
}
@keyframes lb-img-in {
  from { opacity: 0; transform: scale(0.98); }
  to   { opacity: 1; transform: scale(1); }
}
.lb-count {
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.9rem;
  white-space: nowrap;
}

.lb-btn {
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border: 0;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.12);
  color: #fff;
  font-size: 2rem;
  line-height: 1;
  cursor: pointer;
  transition: background 0.2s ease;
}
.lb-btn:hover,
.lb-btn:focus-visible {
  background: rgba(255, 255, 255, 0.28);
}
.lb-btn:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 2px;
}
.lb-close { top: 1rem; right: 1rem; }
.lb-prev  { left: 1rem;  top: 50%; transform: translateY(-50%); }
.lb-next  { right: 1rem; top: 50%; transform: translateY(-50%); }

@media (max-width: 992px) {
  .gallery-grid { columns: 2; }
}
@media (max-width: 576px) {
  .gallery-grid { column-gap: 0.6rem; }
  .gallery-grid li { margin-bottom: 0.6rem; }
  .lightbox { padding: 3.5rem 0.5rem 1rem; }
  .lb-prev, .lb-next { top: auto; bottom: 1rem; transform: none; }
  .lb-prev { left: 1rem; }
  .lb-next { right: 1rem; }
}

@media (prefers-reduced-motion: reduce) {
  .lightbox, .lb-img { animation: none; }
  .thumb, .thumb img { transition: none; }
}
</style>