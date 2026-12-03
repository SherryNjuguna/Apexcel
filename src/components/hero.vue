<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

// Photos live in /public/hero/ (hero-1.jpg + hero-1-m.jpg for mobile, etc.)
// `position` = which part of the photo stays visible when it is cropped.
const slides = [
  { id: 1, alt: "Girls holding their Ayana mentorship completion certificates", position: "50% 40%" },
  { id: 2, alt: "Facilitator presenting to participants at an Apexcel soft skills session", position: "30% 45%" },
  { id: 3, alt: "Participant asking a question during an Apexcel session", position: "45% 40%" },
  { id: 4, alt: "Apexcel facilitators and participants after a training day", position: "50% 40%" },
  { id: 5, alt: "Young people collaborating in a group workshop", position: "45% 50%" },
];

const INTERVAL = 6000;
const current = ref(0);
const paused = ref(false);
const reduceMotion = ref(false);
let timer = null;

const goTo = (i) => {
  current.value = (i + slides.length) % slides.length;
  restart();
};

const next = () => {
  if (!paused.value && !document.hidden) {
    current.value = (current.value + 1) % slides.length;
  }
};

const start = () => {
  if (reduceMotion.value) return; // no autoplay for people who ask for less motion
  timer = setInterval(next, INTERVAL);
};
const stop = () => clearInterval(timer);
const restart = () => {
  stop();
  start();
};

onMounted(() => {
  reduceMotion.value = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  start();
});
onBeforeUnmount(stop);

const scrollToPrograms = () => {
  document.getElementById("programs-section")?.scrollIntoView({ behavior: "smooth" });
};
const navigateToAbout = () => router.push("/about");
</script>

<template>
  <section
    class="hero-section"
    :class="{ 'is-paused': paused }"
    @mouseenter="paused = true"
    @mouseleave="paused = false"
    @focusin="paused = true"
    @focusout="paused = false"
  >
    <!-- Background slideshow -->
    <div class="hero-slides" aria-hidden="true">
      <div
        v-for="(s, i) in slides"
        :key="s.id"
        class="hero-slide"
        :class="{ active: i === current }"
      >
        <picture>
          <source :srcset="`/hero/hero-${s.id}-m.jpg`" media="(max-width: 768px)" />
          <img
            :src="`/hero/hero-${s.id}.jpg`"
            :alt="s.alt"
            :style="{ objectPosition: s.position }"
            :loading="i === 0 ? 'eager' : 'lazy'"
            :fetchpriority="i === 0 ? 'high' : 'auto'"
            decoding="async"
          />
        </picture>
      </div>
    </div>

    <div class="hero-overlay"></div>

    <!-- Hero content -->
    <div class="container hero-content">
      <div class="row justify-content-center">
        <div class="col-lg-8 col-md-10 col-12 text-center">
          <p class="intro-statement">We build:</p>
          <h1 class="main-headline">
            <span class="headline-item">Visionary Leaders.</span>
            <span class="headline-item">Innovative Thinkers.</span>
            <span class="headline-item">Successful Entrepreneurs.</span>
          </h1>
          <p class="tagline">Equipping leaders, transforming tomorrow.</p>

          <div class="action-buttons">
            <button @click="scrollToPrograms" class="btn btn-primary btn-program">
              Our Programs
            </button>
            <button @click="navigateToAbout" class="btn btn-outline-light btn-learn-more">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Slide indicators -->
    <div class="hero-dots" role="group" aria-label="Choose hero photo">
      <button
        v-for="(s, i) in slides"
        :key="s.id"
        class="dot"
        :class="{ active: i === current }"
        :aria-label="`Show photo ${i + 1} of ${slides.length}`"
        :aria-current="i === current ? 'true' : undefined"
        @click="goTo(i)"
      >
        <span class="dot-fill" :style="{ animationDuration: INTERVAL + 'ms' }"></span>
      </button>
    </div>
  </section>
</template>

<style scoped>
.hero-section {
  position: relative;
  min-height: 80vh;
  display: flex;
  align-items: center;
  overflow: hidden;
  background: #0c2a52; /* shows while the first photo loads */
}

/* ===== Slideshow ===== */
.hero-slides,
.hero-slide {
  position: absolute;
  inset: 0;
}

.hero-slide {
  opacity: 0;
  transition: opacity 1.4s ease-in-out;
}
.hero-slide.active {
  opacity: 1;
}

.hero-slide picture,
.hero-slide img {
  display: block;
  width: 100%;
  height: 100%;
}
.hero-slide img {
  object-fit: cover;
  transform: scale(1);
}

/* slow push-in on the visible slide only */
.hero-slide.active img {
  animation: slow-zoom 9s ease-out forwards;
}
@keyframes slow-zoom {
  from { transform: scale(1); }
  to   { transform: scale(1.07); }
}

/* Brand-blue tint keeps white text readable on bright photos */
.hero-overlay {
  position: absolute;
  inset: 0;
  z-index: 1;
  background:
    linear-gradient(to bottom, rgba(12, 42, 82, 0.55), rgba(12, 42, 82, 0.72)),
    radial-gradient(ellipse at center, rgba(8, 24, 52, 0.35) 0%, rgba(8, 24, 52, 0) 70%);
}

/* ===== Content ===== */
.hero-content {
  position: relative;
  z-index: 2;
  padding-top: 2rem;
  padding-bottom: 3.5rem; /* room for the dots */
}

.intro-statement {
  font-size: 1.3rem;
  font-weight: 600;
  color: #fff;
  margin-bottom: 1rem;
  text-transform: uppercase;
  letter-spacing: 2px;
  text-shadow: 1px 1px 3px rgba(0, 0, 0, 0.7);
}

.main-headline {
  color: #fff;
  font-size: 2.5rem;
  font-weight: 600;
  margin-bottom: 1.5rem;
  line-height: 1.1;
}

.headline-item {
  display: block;
  color: #fff;
  margin-bottom: 0.5rem;
  text-shadow: 2px 2px 6px rgba(0, 0, 0, 0.6);
}

.tagline {
  font-size: 1.4rem;
  color: #fff;
  margin-bottom: 2.5rem;
  font-weight: 300;
  text-shadow: 1px 1px 4px rgba(0, 0, 0, 0.7);
}

.action-buttons {
  display: flex;
  gap: 1.5rem;
  justify-content: center;
  flex-wrap: wrap;
}

/* Hero buttons (scoped copies, so this component works on its own) */
.btn-primary {
  background: rgb(20, 101, 167);
  border: 2px solid rgb(20, 101, 167);
  padding: 12px 35px;
  font-size: 1.1rem;
  font-weight: 600;
  border-radius: 50px;
  color: #fff;
  box-shadow: 0 4px 15px rgba(20, 101, 167, 0.35);
  transition: all 0.3s ease;
}
.btn-primary:hover {
  background: rgb(16, 85, 140);
  border-color: rgb(16, 85, 140);
  transform: translateY(-2px);
  color: #fff;
}

.btn-outline-light {
  background: transparent;
  border: 2px solid #fff;
  color: #fff;
  padding: 12px 35px;
  font-size: 1.1rem;
  font-weight: 600;
  border-radius: 50px;
  transition: all 0.3s ease;
}
.btn-outline-light:hover {
  background: #fff;
  color: rgb(20, 101, 167);
  transform: translateY(-2px);
}

/* ===== Slide indicators ===== */
.hero-dots {
  position: absolute;
  left: 50%;
  bottom: 1.25rem;
  transform: translateX(-50%);
  z-index: 3;
  display: flex;
  gap: 0.6rem;
}

/* 44px-tall tap target, thin visual bar */
.dot {
  position: relative;
  width: 36px;
  height: 44px;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
}
.dot::before {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  height: 4px;
  margin-top: -2px;
  border-radius: 2px;
  background: rgba(255, 255, 255, 0.4);
}
.dot-fill {
  position: absolute;
  left: 0;
  top: 50%;
  height: 4px;
  margin-top: -2px;
  width: 0;
  border-radius: 2px;
  background: #fff;
}
.dot.active .dot-fill {
  animation-name: dot-progress;
  animation-timing-function: linear;
  animation-fill-mode: forwards;
}
.hero-section.is-paused .dot-fill {
  animation-play-state: paused;
}
@keyframes dot-progress {
  from { width: 0; }
  to   { width: 100%; }
}
.dot:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 2px;
  border-radius: 4px;
}

/* ===== Entrance (once, on load) ===== */
.hero-content .col-lg-8 {
  animation: fade-in-up 0.8s ease-out;
}
@keyframes fade-in-up {
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* ===== Responsive ===== */
@media (max-width: 768px) {
  .hero-section { min-height: 70vh; padding: 2rem 0; }
  .main-headline { font-size: 2.2rem; }
  .tagline { font-size: 1.2rem; }
  .intro-statement { font-size: 1.1rem; }
  .action-buttons { flex-direction: column; align-items: center; }
  .btn-primary,
  .btn-outline-light { width: 200px; margin: 0.25rem 0; }
}
@media (max-width: 480px) {
  .hero-section { min-height: 60vh; }
  .main-headline { font-size: 1.9rem; }
  .tagline { font-size: 1.1rem; }
}

/* ===== Reduced motion: still photo, no zoom, no auto-advance ===== */
@media (prefers-reduced-motion: reduce) {
  .hero-slide { transition: none; }
  .hero-slide.active img { animation: none; }
  .dot.active .dot-fill { animation: none; width: 100%; }
  .hero-content .col-lg-8 { animation: none; }
}
</style>