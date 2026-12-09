<script setup>
import { computed, onMounted } from "vue";
import Navbar from "../components/Navbar.vue";
import Footer from "../components/Footer.vue";
import { events } from "../data/events.js";

// events[0] is treated as the latest, so add new events at the TOP of the list in events.js
const latest = computed(() => events[0]);
const earlier = computed(() => events.slice(1));

// Up to three participant quotes, collected across all events
const quotes = computed(() => events.flatMap((e) => e.quotes ?? []).slice(0, 3));

const hasRecap = (e) => e.recap !== false;
const thumbOf = (e) => e.coverMobile || e.cover;
const meta = (e) => [e.date].filter(Boolean).join(" \u00b7 ");

onMounted(() => {
  window.scrollTo(0, 0);
  document.title = "Our Impact | Apexcel Ventures";
});
</script>

<template>
  <div>
    <Navbar />

    <!-- Header -->
    <header class="impact-hero">
     

      <div class="container text-center">
        <div class="hero-background desktop-bg">
        <img :src="desktopImage" alt="About Apexcel Ventures" class="background-image">
      </div>
      <div class="hero-background mobile-bg">
        <img :src="mobileImage" alt="About Apexcel Ventures" class="background-image">
      </div>
        <p class="eyebrow">Our impact</p>
        <h1>Stories from the room</h1>
        <p class="impact-lead">
          Sessions and workshops where we equip young people with the skills, mindset and
          connections to lead.
        </p>
      </div>
    </header>

    <!-- Latest event -->
    <section v-if="latest" class="impact-section">
      <div class="container">
        <article class="featured">
          <div class="featured-img">
            <img :src="thumbOf(latest)" :alt="latest.coverAlt" :style="{ objectPosition: latest.coverPosition }" />
          </div>
          <div class="featured-body">
            <p class="tag">Latest event</p>
            <h2>{{ latest.title }}</h2>
            <p v-if="meta(latest)" class="meta">{{ meta(latest) }}</p>
            <p class="summary">{{ latest.summary }}</p>
            <router-link v-if="hasRecap(latest)" :to="`/impact/${latest.slug}`" class="btn btn-primary">
              Read the recap
            </router-link>
          </div>
        </article>
      </div>
    </section>

    <!-- Earlier events (only appears when there is more than one event) -->
    <section v-if="earlier.length" class="impact-section earlier">
      <div class="container">
        <h2 class="section-title">Earlier events</h2>
        <div class="accent-line"></div>
        <div class="event-grid">
          <article v-for="e in earlier" :key="e.slug" class="event-card">
            <div class="card-img">
              <img :src="thumbOf(e)" :alt="e.coverAlt" :style="{ objectPosition: e.coverPosition }" loading="lazy" />
            </div>
            <div class="card-body">
              <h3>{{ e.title }}</h3>
              <p v-if="meta(e)" class="meta">{{ meta(e) }}</p>
              <p class="summary">{{ e.summary }}</p>
              <router-link v-if="hasRecap(e)" :to="`/impact/${e.slug}`" class="card-link">
                Read the recap &rarr;
              </router-link>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Quotes -->
    <section v-if="quotes.length" class="quotes-section">
      <div class="container">
        <h2 class="section-title light text-center">What participants said</h2>
        <div class="quotes-grid">
          <figure v-for="q in quotes" :key="q.text" class="quote-card">
            <blockquote>&ldquo;{{ q.text }}&rdquo;</blockquote>
            <figcaption>{{ q.who }}</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="cta-section">
      <div class="container text-center">
        <h2 class="section-title">Be part of the next one</h2>
        <p class="cta-text">Our next session is planned for next year. Get in touch to hear first.</p>
        <div class="cta-buttons">
          <router-link to="/contact" class="btn btn-primary">Contact us</router-link>
          <router-link to="/programs" class="btn btn-outline-primary">Explore programs</router-link>
        </div>
      </div>
    </section>

    <Footer />
  </div>
</template>

<style scoped>
.impact-hero {
  padding: 5rem 0 4rem;
  color: #fff;
  background: linear-gradient(135deg, #0c2a52 0%, rgb(20, 101, 167) 100%);
}
.impact-hero h1 {
  margin: 0 0 1rem;
  font-size: 3rem;
  font-weight: 700;
}
.eyebrow {
  margin: 0 0 0.5rem;
  text-transform: uppercase;
  letter-spacing: 2px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.85);
}

.hero-background {
  position: absolute;
  inset: 0;
  z-index: 0;
}

.background-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

/* Background image switching */
.desktop-bg { display: block; }
.mobile-bg { display: none; }

.about-hero-section .container {
  position: relative;
  z-index: 2;
}

.impact-lead {
  max-width: 56ch;
  margin: 0 auto;
  font-size: 1.25rem;
  font-weight: 300;
  line-height: 1.5;
}

.impact-section {
  padding: 4rem 0;
  background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
}
.impact-section.earlier {
  padding-top: 1rem;
}

/* Featured */
.featured {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  overflow: hidden;
  border-radius: 20px;
  background: #fff;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.12);
}
.featured-img {
  min-height: 360px;
}
.featured-img img,
.card-img img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.featured-body {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 2.5rem;
}
.tag {
  margin: 0 0 0.5rem;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: rgba(20, 101, 167, 0.8);
}
.featured-body h2 {
  margin-bottom: 0.5rem;
  font-size: 2.2rem;
  font-weight: 700;
  color: rgb(20, 101, 167);
}
.meta {
  margin-bottom: 1rem;
  font-weight: 600;
  color: #6b7a90;
}
.summary {
  margin-bottom: 1.5rem;
  font-size: 1.1rem;
  line-height: 1.65;
  color: #555;
}
.featured-body .btn {
  align-self: flex-start;
}

/* Earlier events */
.section-title {
  margin-bottom: 1rem;
  font-size: 2.2rem;
  font-weight: 700;
  color: rgb(20, 101, 167);
}
.section-title.light {
  margin-bottom: 2.5rem;
  color: #fff;
}
.accent-line {
  width: 80px;
  height: 4px;
  margin-bottom: 2rem;
  border-radius: 2px;
  background: linear-gradient(90deg, rgb(20, 101, 167) 0%, rgb(12, 65, 107) 100%);
}
.event-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}
.event-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 18px;
  background: #fff;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.event-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
}
.card-img {
  height: 210px;
  overflow: hidden;
}
.card-body {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 1.5rem;
}
.card-body h3 {
  margin-bottom: 0.4rem;
  font-size: 1.3rem;
  font-weight: 700;
  color: rgb(20, 101, 167);
}
.card-body .summary {
  flex: 1;
  font-size: 1rem;
}
.card-link {
  font-weight: 700;
  text-decoration: none;
  color: rgb(20, 101, 167);
}
.card-link:hover {
  text-decoration: underline;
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
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.1);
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
.cta-text {
  margin-bottom: 2rem;
  font-size: 1.15rem;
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

@media (max-width: 992px) {
  .featured { grid-template-columns: 1fr; }
  .featured-img { min-height: 260px; }
  .event-grid,
  .quotes-grid { grid-template-columns: 1fr; }
}
@media (max-width: 768px) {
  .impact-hero { padding: 3.5rem 0 3rem; }
  .impact-hero h1 { font-size: 2.2rem; }
  .impact-lead { font-size: 1.1rem; }
  .featured-body { padding: 1.75rem; }
  .featured-body h2 { font-size: 1.7rem; }
  .section-title { font-size: 1.8rem; }
  .impact-section { padding: 3rem 0; }
}
@media (prefers-reduced-motion: reduce) {
  .event-card { transition: none; }
}
</style>
