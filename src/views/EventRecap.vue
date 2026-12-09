<script setup>
import { computed, onMounted, watchEffect } from "vue";
import { useRoute } from "vue-router";
import Navbar from "../components/Navbar.vue";
import Footer from "../components/Footer.vue";
import PhotoGallery from "../components/PhotoGallery.vue";
import { getEvent } from "../data/events.js";

const route = useRoute();
const event = computed(() => getEvent(route.params.slug));

// Page title + description for browser tabs and search results
watchEffect(() => {
  if (!event.value) return;
  document.title = `${event.value.title} | Apexcel Ventures`;
  let meta = document.querySelector('meta[name="description"]');
  if (!meta) {
    meta = document.createElement("meta");
    meta.name = "description";
    document.head.appendChild(meta);
  }
  meta.content = event.value.summary;
});

onMounted(() => window.scrollTo(0, 0));

const hasVideo = computed(() => !!(event.value?.video?.src || event.value?.youtubeId));

const details = computed(() => {
  const e = event.value;
  if (!e) return [];
  return [
    e.date && { label: "Date", value: e.date },
    e.time && { label: "Time", value: e.time },
    e.venue && { label: "Venue", value: e.venue },
    e.organizer && { label: "Organized by", value: e.organizer },
    e.participants && { label: "Participants", value: String(e.participants) },
  ].filter(Boolean);
});
</script>

<template>
  <div>
    <Navbar />

    <!-- Not found -->
    <section v-if="!event" class="not-found">
      <div class="container text-center">
        <h1>We could not find that story</h1>
        <router-link to="/impact" class="btn btn-primary">Back to Impact</router-link>
      </div>
    </section>

    <template v-else>
      <!-- Cover -->
      <header class="recap-hero">
        <picture class="recap-hero-img">
          <source v-if="event.coverMobile" :srcset="event.coverMobile" media="(max-width: 768px)" />
          <img
            :src="event.cover"
            :alt="event.coverAlt"
            :style="{ objectPosition: event.coverPosition }"
            fetchpriority="high"
          />
        </picture>
        <div class="recap-hero-overlay"></div>

        <div class="container recap-hero-content">
          <router-link to="/impact" class="back-link">&larr; All stories</router-link>
          <p class="eyebrow">Event recap</p>
          <h1 class="recap-title">{{ event.title }}</h1>
          <p class="recap-summary">{{ event.summary }}</p>
        </div>
      </header>

      <!-- Key details -->
      <section v-if="details.length" class="details-bar">
        <div class="container">
          <dl class="details">
            <div v-for="d in details" :key="d.label" class="detail">
              <dt>{{ d.label }}</dt>
              <dd>{{ d.value }}</dd>
            </div>
          </dl>
        </div>
      </section>

      <!-- Video -->
      <section v-if="hasVideo" class="recap-section">
        <div class="container">
          <div class="narrow">
            <h2 class="section-title">Watch the recap</h2>
            <div class="video-frame">
              <!-- Self-hosted video -->
              <video
                v-if="event.video?.src"
                controls
                playsinline
                preload="metadata"
                :poster="event.video.poster"
              >
                <source :src="event.video.src" type="video/mp4" />
                Your browser does not support video playback.
              </video>
              <!-- YouTube (use later) -->
              <iframe
                v-else
                :src="`https://www.youtube-nocookie.com/embed/${event.youtubeId}`"
                :title="`${event.title} recap video`"
                loading="lazy"
                allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      <!-- Write-up -->
      <section class="recap-section">
        <div class="container">
          <div class="narrow">
            <p v-for="(p, i) in event.intro" :key="i" :class="i === 0 ? 'lead-text' : 'body-text'">
              {{ p }}
            </p>
          </div>

          <div v-if="event.covered?.length" class="narrow-wide">
            <h2 class="section-title">What we covered</h2>
            <div class="accent-line"></div>
            <div class="covered-grid">
              <article v-for="(c, i) in event.covered" :key="c.title" class="covered-card">
                <span class="covered-num">{{ String(i + 1).padStart(2, "0") }}</span>
                <h3>{{ c.title }}</h3>
                <p>{{ c.text }}</p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <!-- Quotes -->
      <section v-if="event.quotes?.length" class="quotes-section">
        <div class="container">
          <h2 class="section-title text-center light">What participants said</h2>
          <div class="quotes-grid">
            <figure v-for="q in event.quotes" :key="q.text" class="quote-card">
              <blockquote>&ldquo;{{ q.text }}&rdquo;</blockquote>
              <figcaption>{{ q.who }}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <!-- Gallery -->
      <section v-if="event.gallery?.length" class="recap-section">
        <div class="container">
          <h2 class="section-title">Moments from the day</h2>
          <div class="accent-line"></div>
          <PhotoGallery :photos="event.gallery" />
        </div>
      </section>

      <!-- Thanks + CTA -->
      <section class="cta-section">
        <div class="container">
          <div class="narrow text-center">
            <p v-if="event.thanks" class="thanks">{{ event.thanks }}</p>
            <div class="cta-buttons">
              <router-link to="/contact" class="btn btn-primary">Join our next session</router-link>
              <router-link to="/programs" class="btn btn-outline-primary">Explore programs</router-link>
            </div>
          </div>
        </div>
      </section>
    </template>

    <Footer />
  </div>
</template>

<style scoped>
/* ===== Cover ===== */
.recap-hero {
  position: relative;
  min-height: 56vh;
  display: flex;
  align-items: flex-end;
  overflow: hidden;
  background: #0c2a52;
}
.recap-hero-img,
.recap-hero-img img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.recap-hero-img img {
  object-fit: cover;
}
.recap-hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(12, 42, 82, 0.92) 0%, rgba(12, 42, 82, 0.6) 55%, rgba(12, 42, 82, 0.45) 100%);
}
.recap-hero-content {
  position: relative;
  z-index: 1;
  padding-top: 5rem;
  padding-bottom: 3rem;
  color: #fff;
  animation: fade-in-up 0.8s ease-out;
}
.back-link {
  display: inline-block;
  margin-bottom: 1.5rem;
  color: rgba(255, 255, 255, 0.85);
  text-decoration: none;
  font-weight: 600;
  font-size: 0.95rem;
}
.back-link:hover {
  color: #fff;
  text-decoration: underline;
}
.eyebrow {
  margin: 0 0 0.5rem;
  text-transform: uppercase;
  letter-spacing: 2px;
  font-weight: 600;
  font-size: 0.95rem;
  color: rgba(255, 255, 255, 0.85);
}
.recap-title {
  max-width: 18ch;
  margin: 0 0 1rem;
  font-size: 3rem;
  font-weight: 700;
  line-height: 1.1;
  text-shadow: 2px 2px 8px rgba(0, 0, 0, 0.4);
}
.recap-summary {
  max-width: 60ch;
  margin: 0;
  font-size: 1.25rem;
  font-weight: 300;
  line-height: 1.5;
  color: #fff;
}

/* ===== Details bar ===== */
.details-bar {
  background: #fff;
  border-bottom: 1px solid #e3e9f1;
}
.details {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem 3rem;
  margin: 0;
  padding: 1.4rem 0;
}
.detail dt {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  font-weight: 700;
  color: #6b7a90;
}
.detail dd {
  margin: 0.15rem 0 0;
  font-weight: 600;
  color: rgb(20, 101, 167);
}

/* ===== Sections ===== */
.recap-section {
  padding: 4rem 0;
  background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
}
.narrow {
  max-width: 760px;
  margin: 0 auto;
}
.narrow-wide {
  max-width: 980px;
  margin: 3.5rem auto 0;
}
.section-title {
  margin-bottom: 1rem;
  font-size: 2.2rem;
  font-weight: 700;
  color: rgb(20, 101, 167);
}
.section-title.light {
  color: #fff;
  margin-bottom: 2.5rem;
}
.accent-line {
  width: 80px;
  height: 4px;
  margin-bottom: 2rem;
  border-radius: 2px;
  background: linear-gradient(90deg, rgb(20, 101, 167) 0%, rgb(12, 65, 107) 100%);
}
.lead-text {
  margin-bottom: 1.5rem;
  font-size: 1.3rem;
  line-height: 1.6;
  color: #333;
}
.body-text {
  margin-bottom: 1.2rem;
  font-size: 1.1rem;
  line-height: 1.75;
  color: #555;
}

/* Video */
.video-frame {
  position: relative;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: 16px;
  background: #0c2a52;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
}
.video-frame video,
.video-frame iframe {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
}
.video-frame video {
  object-fit: contain;
  background: #000;
}

/* What we covered */
.covered-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
}
.covered-card {
  padding: 1.75rem;
  border-radius: 18px;
  background: #fff;
  border-top: 4px solid rgb(20, 101, 167);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.covered-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 18px 38px rgba(0, 0, 0, 0.13);
}
.covered-num {
  display: block;
  margin-bottom: 0.5rem;
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 2px;
  color: rgba(20, 101, 167, 0.55);
}
.covered-card h3 {
  margin-bottom: 0.6rem;
  font-size: 1.3rem;
  font-weight: 700;
  color: rgb(20, 101, 167);
}
.covered-card p {
  margin: 0;
  line-height: 1.65;
  color: #555;
}

/* Quotes */
.quotes-section {
  padding: 4.5rem 0;
  background: linear-gradient(135deg, #0c2a52 0%, rgb(20, 101, 167) 100%);
}
.quotes-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}
.quote-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  margin: 0;
  padding: 2rem;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #fff;
}
.quote-card blockquote {
  margin: 0 0 1.5rem;
  font-size: 1.1rem;
  line-height: 1.65;
}
.quote-card figcaption {
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.8);
}

/* CTA */
.cta-section {
  padding: 4.5rem 0;
  background: #f1f5fa;
}
.thanks {
  margin-bottom: 2rem;
  font-size: 1.15rem;
  line-height: 1.7;
  color: #444;
}
.cta-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

/* Buttons (scoped copies of the site's pill buttons) */
.btn-primary {
  padding: 12px 32px;
  border: 2px solid rgb(20, 101, 167);
  border-radius: 50px;
  background: rgb(20, 101, 167);
  color: #fff;
  font-weight: 600;
  box-shadow: 0 4px 15px rgba(20, 101, 167, 0.3);
  transition: all 0.3s ease;
}
.btn-primary:hover {
  background: rgb(16, 85, 140);
  border-color: rgb(16, 85, 140);
  transform: translateY(-2px);
  color: #fff;
}
.btn-outline-primary {
  padding: 12px 32px;
  border: 2px solid rgb(20, 101, 167);
  border-radius: 50px;
  background: transparent;
  color: rgb(20, 101, 167);
  font-weight: 600;
  transition: all 0.3s ease;
}
.btn-outline-primary:hover {
  background: rgb(20, 101, 167);
  color: #fff;
  transform: translateY(-2px);
}

.not-found {
  padding: 8rem 0;
}

@keyframes fade-in-up {
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* ===== Responsive ===== */
@media (max-width: 992px) {
  .quotes-grid { grid-template-columns: 1fr; }
}
@media (max-width: 768px) {
  .recap-hero { min-height: 50vh; }
  .recap-title { font-size: 2.2rem; }
  .recap-summary { font-size: 1.1rem; }
  .covered-grid { grid-template-columns: 1fr; }
  .section-title { font-size: 1.8rem; }
  .recap-section { padding: 3rem 0; }
  .details { gap: 1rem 2rem; }
}

@media (prefers-reduced-motion: reduce) {
  .recap-hero-content { animation: none; }
  .covered-card { transition: none; }
}
</style>
