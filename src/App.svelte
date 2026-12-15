<script lang="ts">
  import { BRAND_ASSETS, MAPS_URL, NAV_ANCHORS } from './lib/data/tripticoData';
  import GoldIcon from './lib/components/GoldIcon.svelte';
  import InvitationSection from './lib/components/InvitationSection.svelte';
  import MitoRealidadGame from './lib/components/MitoRealidadGame.svelte';
  import QuestionsDeck from './lib/components/QuestionsDeck.svelte';
  import Triptych3DViewer from './lib/components/Triptych3DViewer.svelte';
  import TriptychSections from './lib/components/TriptychSections.svelte';
  import WelcomeMailboxSection from './lib/components/WelcomeMailboxSection.svelte';

  type FaceView = 'todas' | 'cara1' | 'cara2' | 'cara3';

  let activeSection = $state('que-es');
  let activeFace = $state<FaceView>('todas');
  let showBackToTop = $state(false);
  let toastMessage = $state<string | null>(null);
  let toastTimer: ReturnType<typeof setTimeout> | null = null;

  function showToast(message: string) {
    toastMessage = message;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastMessage = null;
    }, 3400);
  }

  function navigateToSection(sectionId: string) {
    activeSection = sectionId;

    // Ensure the requested triptych face is visible if currently in single-face mode
    if (activeFace !== 'todas') {
      if (sectionId === 'que-es') activeFace = 'cara1';
      else if (sectionId === 'pilares') activeFace = 'cara2';
      else if (sectionId === 'ministracion') activeFace = 'cara3';
    }

    requestAnimationFrame(() => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  $effect(() => {
    function handleScroll() {
      showBackToTop = window.scrollY > 420;

      const offset = 180;
      for (let i = NAV_ANCHORS.length - 1; i >= 0; i--) {
        const anchor = NAV_ANCHORS[i];
        const el = document.getElementById(anchor.id);
        if (el && el.getBoundingClientRect().top <= offset) {
          activeSection = anchor.id;
          break;
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (toastTimer) clearTimeout(toastTimer);
    };
  });
</script>

<div class="ceremonial-backdrop min-h-screen text-[#F8FAFC]">
  <!-- Top Bar (Strict 3-Zone Contract, compact 56px height <= 15% mobile sticky cap) -->
  <header class="sticky top-0 z-40 border-b border-[#D4AF37]/20 bg-[#0A192F]/90 backdrop-blur-md">
    <div class="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:gap-6 sm:px-6 lg:gap-8">
      <!-- Zone 1: Single-line Brand Wordmark + Logo -->
      <a
        href="#inicio"
        onclick={(e) => {
          e.preventDefault();
          scrollToTop();
        }}
        class="inline-flex min-w-0 items-center gap-2.5 shrink-0"
      >
        <img
          src={BRAND_ASSETS.logo}
          alt="Logo Quórum de Élderes Barrio La Cisterna"
          width="36"
          height="36"
          decoding="async"
          class="h-8 w-8 shrink-0 sm:h-11 sm:w-11"
        />
        <span class="font-display text-sm font-semibold tracking-wider text-[#E5C158] whitespace-nowrap sm:text-lg">
          Quórum de Élderes
        </span>
      </a>

      <!-- Zone 2: 5 concise single-line text navigation links -->
      <nav
        aria-label="Navegación principal"
        class="hidden items-center gap-6 text-sm font-medium text-[#CBD5E1] md:flex"
      >
        {#each NAV_ANCHORS as anchor (anchor.id)}
          <a
            href={`#${anchor.id}`}
            onclick={(e) => {
              e.preventDefault();
              navigateToSection(anchor.id);
            }}
            class="whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#E5C158] {activeSection ===
            anchor.id
              ? 'text-[#E5C158] underline decoration-[#D4AF37]/70 underline-offset-8'
              : ''}"
          >
            {anchor.shortLabel}
          </a>
        {/each}
      </nav>

      <!-- Zone 3: 1 primary action -->
      <div class="shrink-0">
        <a
          href={MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#D4AF37] px-3.5 py-1.5 text-xs font-semibold text-[#0A192F] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#E5C158] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3D98B] sm:px-4 sm:text-sm"
        >
          <GoldIcon name="mapPin" class="h-3.5 w-3.5" />
          <span>Cómo llegar</span>
        </a>
      </div>
    </div>
  </header>

  <main id="inicio" class="pb-24">
    <!-- A. HERO SECTION -->
    <section class="relative overflow-hidden pt-10 pb-10 sm:pt-14 sm:pb-12">
      <div class="mx-auto max-w-6xl px-4 text-center sm:px-6">
        <!-- Brand Emblem -->
        <div class="mx-auto mb-5 flex justify-center">
          <div class="relative inline-flex items-center justify-center">
            <div
              class="pointer-events-none absolute inset-4 rounded-full bg-[#D4AF37]/30 blur-2xl"
              aria-hidden="true"
            ></div>
            <img
              src={BRAND_ASSETS.logo}
              alt="Emblema Quórum de Élderes Barrio La Cisterna"
              width="288"
              height="288"
              fetchpriority="high"
              decoding="async"
              class="relative h-52 w-52 rounded-full object-contain [filter:drop-shadow(0_14px_24px_rgba(4,10,22,0.7))_drop-shadow(0_0_22px_rgba(212,175,55,0.4))] sm:h-96 sm:w-96"
            />
          </div>
        </div>

        <!-- Ceremonial Kicker (Zero-Pill discipline: clean unboxed typography with gold hairlines) -->
        <div class="mx-auto flex items-center justify-center gap-3 text-[11px] font-semibold tracking-[0.22em] text-[#E5C158] sm:text-xs">
          <span class="hidden h-px w-10 bg-gradient-to-r from-transparent to-[#D4AF37]/70 sm:block" aria-hidden="true"></span>
          <span>PUERTAS ABIERTAS • BARRIO LA CISTERNA</span>
          <span class="hidden h-px w-10 bg-gradient-to-l from-transparent to-[#D4AF37]/70 sm:block" aria-hidden="true"></span>
        </div>

        <h1 class="gold-text-gradient mx-auto mt-4 max-w-4xl font-display text-4xl font-bold tracking-[0.06em] sm:text-5xl lg:text-6xl">
          QUÓRUM DE ÉLDERES
        </h1>

        <p class="mt-3 font-display text-lg font-medium tracking-wide text-[#F8FAFC] sm:text-2xl">
          Fe en Acción, Hermandad y Servicio
        </p>

        <p class="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base sm:leading-7">
          Conoce cómo los hombres de nuestra congregación sirven a Dios, cuidan a las familias y fortalecen nuestra fe en Jesucristo.
        </p>

        <!-- Ornamental Gold Hairline Divider -->
        <div class="mx-auto mt-7 flex max-w-xs items-center justify-center gap-3" aria-hidden="true">
          <div class="h-px flex-1 bg-gradient-to-r from-transparent to-[#D4AF37]/60"></div>
          <div class="h-1.5 w-1.5 rotate-45 bg-[#D4AF37]"></div>
          <div class="h-px flex-1 bg-gradient-to-l from-transparent to-[#D4AF37]/60"></div>
        </div>

        <!-- Quick Navigation Anchors (Tabs / Anclas) -->
        <nav
          aria-label="Secciones del tríptico"
          class="mx-auto mt-7 flex max-w-5xl items-center gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:justify-center sm:overflow-visible sm:pb-0"
        >
          {#each NAV_ANCHORS as anchor (anchor.id)}
            <a
              href={`#${anchor.id}`}
              onclick={(e) => {
                e.preventDefault();
                navigateToSection(anchor.id);
              }}
              class="inline-flex min-h-[42px] shrink-0 items-center rounded-lg border px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#E5C158] sm:text-sm {activeSection ===
              anchor.id
                ? 'border-[#E5C158] bg-[#D4AF37]/15 text-[#E5C158]'
                : 'border-[#D4AF37]/25 bg-[#0F2342]/80 text-[#CBD5E1] hover:border-[#D4AF37]/55 hover:text-[#F8FAFC]'}"
            >
              {anchor.fullLabel}
            </a>
          {/each}
        </nav>
      </div>
    </section>

    <!-- INTERACTIVE 3D FOLDABLE DIGITAL TRIPTYCH -->
    <div class="pb-16 sm:pb-24">
      <Triptych3DViewer onSelectSection={navigateToSection} />
    </div>

    <!-- SECTIONS 1, 2 & 3 (CARAS 1, 2 Y 3 DEL TRÍPTICO) -->
    <div class="pb-20 sm:pb-28">
      <TriptychSections
        {activeFace}
        onChangeFace={(face) => (activeFace = face)}
      />
    </div>

    <!-- SECTION 4: MAZO INTERACTIVO "PREGUNTAS SIN FILTRO" -->
    <div class="border-y border-[#D4AF37]/15 bg-[#071224]/45 py-20 sm:py-28">
      <QuestionsDeck />
    </div>

    <!-- SECTION 5: JUEGO INTERACTIVO "MITO O REALIDAD" -->
    <div class="border-b border-[#D4AF37]/15 py-20 sm:py-28">
      <MitoRealidadGame onNotify={showToast} />
    </div>

    <!-- SECTION 6: INVITACIÓN, UBICACIÓN Y TARJETA DE PRESENTACIÓN DIGITAL -->
    <div class="py-20 sm:py-28">
      <InvitationSection onNotify={showToast} />
    </div>

    <!-- SECTION 7: BUZÓN DE BIENVENIDA Y SERVICIO -->
    <div class="border-t border-[#D4AF37]/15 bg-[#071224]/45 pt-20 sm:pt-28">
      <WelcomeMailboxSection onNotify={showToast} />
    </div>
  </main>

  <!-- G. OFFICIAL FOOTER -->
  <footer class="border-t border-[#D4AF37]/25 bg-[#071224]/85 py-10">
    <div class="mx-auto max-w-6xl px-4 text-center sm:px-6">
      <div class="mx-auto mb-4 flex justify-center">
        <img
          src={BRAND_ASSETS.logo}
          alt="Logo Quórum de Élderes Barrio La Cisterna"
          width="56"
          height="56"
          loading="lazy"
          decoding="async"
          class="h-44 w-44 rounded-full object-contain drop-shadow-[0_6px_18px_rgba(212,175,55,0.22)]"
        />
      </div>

      <div class="mx-auto mb-4 flex max-w-[180px] items-center justify-center gap-2.5" aria-hidden="true">
        <div class="h-px flex-1 bg-gradient-to-r from-transparent to-[#D4AF37]/55"></div>
        <div class="h-1.5 w-1.5 rotate-45 border border-[#D4AF37]/80"></div>
        <div class="h-px flex-1 bg-gradient-to-l from-transparent to-[#D4AF37]/55"></div>
      </div>

      <p class="font-display text-xs tracking-[0.12em] text-[#E5C158]/95 sm:text-sm">
        La Iglesia de Jesucristo de los Santos de los Últimos Días • Quórum de Élderes Barrio La Cisterna
      </p>
      <p class="mt-2 text-xs text-[#CBD5E1]/70">
        Fernández Albano 095, La Cisterna • Domingos 10:00 hrs
      </p>
    </div>
  </footer>

  <!-- Discreet Floating Back-to-Top Button (↑) -->
  {#if showBackToTop}
    <button
      type="button"
      onclick={scrollToTop}
      aria-label="Volver arriba"
      class="fixed right-5 bottom-5 z-40 inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[#E5C158]/60 bg-[#0F2342]/95 text-[#E5C158] shadow-[0_8px_24px_rgba(4,10,22,0.65)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#132C50] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C158]"
    >
      <GoldIcon name="arrowUp" class="h-5 w-5" />
    </button>
  {/if}

  <!-- Subtle Accessible Toast Confirmation -->
  {#if toastMessage}
    <div
      role="status"
      aria-live="polite"
      class="fixed bottom-5 left-1/2 z-50 flex max-w-[90vw] -translate-x-1/2 items-center gap-2.5 rounded-lg border border-[#E5C158]/55 bg-[#0F2342]/95 px-4 py-3 text-xs font-medium text-[#F8FAFC] shadow-2xl backdrop-blur-md sm:text-sm"
    >
      <GoldIcon name="check" class="h-4 w-4 shrink-0 text-[#E5C158]" />
      <span>{toastMessage}</span>
    </div>
  {/if}
</div>
