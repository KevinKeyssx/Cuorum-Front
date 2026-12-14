<script lang="ts">
  import { MINISTRY_BLOCKS, PILLARS } from '../data/tripticoData';
  import FiligreeFrame from './FiligreeFrame.svelte';
  import GoldIcon from './GoldIcon.svelte';

  type FaceView = 'todas' | 'cara1' | 'cara2' | 'cara3';

  interface Props {
    activeFace?: FaceView;
    onChangeFace?: (face: FaceView) => void;
  }

  let { activeFace = 'todas', onChangeFace }: Props = $props();

  let touchStartX = $state<number | null>(null);

  function selectFace(face: FaceView) {
    onChangeFace?.(face);
  }

  function handleTouchStart(event: TouchEvent) {
    if (activeFace === 'todas') return;
    touchStartX = event.touches[0]?.clientX ?? null;
  }

  function handleTouchEnd(event: TouchEvent) {
    if (activeFace === 'todas' || touchStartX === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX;
    const delta = endX - touchStartX;
    touchStartX = null;

    if (Math.abs(delta) < 55) return;
    const order: Exclude<FaceView, 'todas'>[] = ['cara1', 'cara2', 'cara3'];
    const currentIndex = order.indexOf(activeFace);
    if (delta < 0 && currentIndex < order.length - 1) {
      selectFace(order[currentIndex + 1]);
    } else if (delta > 0 && currentIndex > 0) {
      selectFace(order[currentIndex - 1]);
    }
  }
</script>

<div
  class="mx-auto max-w-6xl space-y-20 px-4 sm:px-6"
  role="region"
  aria-label="Secciones interiores del tríptico"
  ontouchstart={handleTouchStart}
  ontouchend={handleTouchEnd}
>
  <!-- Interactive Face Selector (Mobile-friendly tabbed triptych mode or full scroll) -->
  <div class="flex flex-col items-start justify-between gap-4 border-y border-[#D4AF37]/20 py-4 sm:flex-row sm:items-center">
    <div class="text-xs tracking-wide text-[#CBD5E1]">
      <span class="font-semibold text-[#E5C158]">Lectura del tríptico interior</span>
      <span class="mx-2 text-[#D4AF37]/50" aria-hidden="true">·</span>
      <span>Caras 1, 2 y 3</span>
    </div>

    <div
      class="flex w-full items-center gap-1 overflow-x-auto rounded-lg border border-[#D4AF37]/25 bg-[#0F2342] p-1 sm:w-auto"
      role="tablist"
      aria-label="Seleccionar cara del tríptico"
    >
      {#each [
        { id: 'todas', label: 'Ver las 3 caras' },
        { id: 'cara1', label: 'Cara 1 · Quórum' },
        { id: 'cara2', label: 'Cara 2 · 4 Pilares' },
        { id: 'cara3', label: 'Cara 3 · Ministración' },
      ] as tab (tab.id)}
        <button
          type="button"
          role="tab"
          aria-selected={activeFace === tab.id}
          onclick={() => selectFace(tab.id as FaceView)}
          class="min-h-[40px] flex-1 cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#E5C158] sm:flex-initial sm:text-sm {activeFace ===
          tab.id
            ? 'bg-[#D4AF37] text-[#0A192F] font-semibold shadow-sm'
            : 'text-[#CBD5E1] hover:text-[#F8FAFC]'}"
        >
          {tab.label}
        </button>
      {/each}
    </div>
  </div>

  <!-- SECCIÓN 1: ¿QUÉ ES UN QUÓRUM DE ÉLDERES? (Cara 1) -->
  {#if activeFace === 'todas' || activeFace === 'cara1'}
    <section id="que-es" class="scroll-mt-24">
      <div class="mb-8 flex flex-col gap-2">
        <p class="text-xs font-medium tracking-[0.2em] text-[#E5C158]/90 uppercase">
          Cara 1 del Tríptico · Hermandad y Sacerdocio
        </p>
        <h2 class="font-display text-3xl font-semibold tracking-wide text-[#E5C158] sm:text-4xl">
          ¿Qué es un Quórum?
        </h2>
      </div>

      <div class="grid items-stretch gap-6 lg:grid-cols-12">
        <!-- Main Quorum Explanation -->
        <FiligreeFrame class="gold-shimmer-surface p-6 sm:p-9 lg:col-span-7">
          <div class="flex h-full flex-col justify-between gap-6">
            <div>
              <div class="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-lg border border-[#D4AF37]/35 bg-[#0F2342] text-[#E5C158]">
                <GoldIcon name="council" class="h-6 w-6" />
              </div>
              <p class="max-w-prose text-base leading-relaxed text-[#F8FAFC] sm:text-lg sm:leading-8">
                En La Iglesia de Jesucristo de los Santos de los Últimos Días, todos los hombres adultos (desde los 18 años) forman una hermandad unida bajo el sacerdocio llamada Quórum de Élderes. Servimos de manera voluntaria, sin remuneración, apoyándonos como hermanos en la fe.
              </p>
            </div>

            <div class="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-[#D4AF37]/20 pt-5 text-xs font-medium text-[#CBD5E1]">
              <span>Desde los 18 años</span>
              <span class="text-[#D4AF37]/60" aria-hidden="true">·</span>
              <span>Servicio 100% voluntario</span>
              <span class="text-[#D4AF37]/60" aria-hidden="true">·</span>
              <span>Hermandad en la fe</span>
            </div>
          </div>
        </FiligreeFrame>

        <!-- Highlighted Subsection: El Sacerdocio -->
        <FiligreeFrame
          class="gold-shimmer-surface bg-gradient-to-br from-[#132C50] via-[#0F2342] to-[#0A192F] p-6 sm:p-9 lg:col-span-5"
        >
          <div class="flex h-full flex-col justify-between gap-5">
            <div>
              <div class="mb-5 flex items-center gap-3">
                <div class="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E5C158]/45 bg-[#D4AF37]/12 text-[#E5C158]">
                  <GoldIcon name="blessing" class="h-5 w-5" />
                </div>
                <span class="text-xs font-medium tracking-[0.16em] text-[#E5C158]/90 uppercase">
                  Autoridad Restaurada
                </span>
              </div>

              <h3 class="font-display text-xl font-semibold text-[#E5C158] sm:text-2xl">
                El Sacerdocio: Autoridad para Servir
              </h3>

              <p class="mt-4 text-sm leading-relaxed text-[#CBD5E1] sm:text-base sm:leading-7">
                Dios ha restaurado Su sacerdocio: la autoridad y el poder para actuar en Su nombre, bendecir a los enfermos, consolar a los afligidos y fortalecer a las familias.
              </p>
            </div>

            <div class="flex items-center gap-3 pt-2" aria-hidden="true">
              <div class="h-px flex-1 bg-gradient-to-r from-[#D4AF37]/50 to-transparent"></div>
              <span class="font-display text-xs tracking-widest text-[#D4AF37]/80">FE EN ACCIÓN</span>
              <div class="h-px flex-1 bg-gradient-to-l from-[#D4AF37]/50 to-transparent"></div>
            </div>
          </div>
        </FiligreeFrame>
      </div>
    </section>
  {/if}

  <!-- SECCIÓN 2: NUESTROS 4 PILARES (Cara 2) -->
  {#if activeFace === 'todas' || activeFace === 'cara2'}
    <section id="pilares" class="scroll-mt-24">
      <div class="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p class="text-xs font-medium tracking-[0.2em] text-[#E5C158]/90 uppercase">
            Cara 2 del Tríptico · Fe en Acción · Barrio La Cisterna
          </p>
          <h2 class="mt-1 font-display text-3xl font-semibold tracking-wide text-[#E5C158] sm:text-4xl">
            Nuestros 4 Pilares
          </h2>
        </div>
        <p class="max-w-md text-sm text-[#CBD5E1]">
          Cuatro propósitos concretos que guían nuestro servicio diario en el hogar y en la comunidad.
        </p>
      </div>

      <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {#each PILLARS as pillar (pillar.number)}
          <FiligreeFrame
            subtle
            class="gold-shimmer-surface group flex h-full flex-col p-6 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#D4AF37]/60"
          >
            <div class="mb-5 flex items-center justify-between">
              <div class="inline-flex h-12 w-12 items-center justify-center rounded-lg border border-[#D4AF37]/40 bg-[#0F2342] text-[#E5C158] transition-colors duration-200 group-hover:border-[#E5C158] group-hover:bg-[#1B3B68]">
                <GoldIcon name={pillar.icon} class="h-6 w-6" />
              </div>
              <span class="font-display text-sm font-semibold tabular-nums text-[#D4AF37]/80">
                {pillar.number}
              </span>
            </div>

            <h3 class="font-display text-lg font-semibold leading-snug text-[#E5C158]">
              {pillar.title}
            </h3>

            <p class="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
              {pillar.description}
            </p>
          </FiligreeFrame>
        {/each}
      </div>
    </section>
  {/if}

  <!-- SECCIÓN 3: MINISTRACIÓN, TEMPLO Y ADMINISTRACIÓN (Cara 3) -->
  {#if activeFace === 'todas' || activeFace === 'cara3'}
    <section id="ministracion" class="scroll-mt-24">
      <div class="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p class="text-xs font-medium tracking-[0.2em] text-[#E5C158]/90 uppercase">
            Cara 3 del Tríptico · Acompañamiento y Guía
          </p>
          <h2 class="mt-1 font-display text-3xl font-semibold tracking-wide text-[#E5C158] sm:text-4xl">
            Ministración, Templo y Administración
          </h2>
        </div>
        <p class="max-w-md text-sm text-[#CBD5E1]">
          Cuidar a cada familia uno a uno, prepararnos para el Santo Templo y deliberar en consejo.
        </p>
      </div>

      <div class="grid gap-6 lg:grid-cols-3">
        {#each MINISTRY_BLOCKS as block, index (block.title)}
          <FiligreeFrame
            class="gold-shimmer-surface group flex h-full flex-col p-6 sm:p-7 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#E5C158]/65"
          >
            <div class="mb-5 flex items-center justify-between border-b border-[#D4AF37]/20 pb-4">
              <span class="text-xs font-semibold tracking-[0.16em] text-[#E5C158]/90 uppercase">
                {block.kicker}
              </span>
              <span class="font-display text-xs tabular-nums text-[#CBD5E1]/70">
                0{index + 1}
              </span>
            </div>

            <div class="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg border border-[#D4AF37]/35 bg-[#0F2342] text-[#E5C158] transition-colors duration-200 group-hover:bg-[#1B3B68]">
              <GoldIcon name={block.icon} class="h-6 w-6" />
            </div>

            <h3 class="font-display text-xl font-semibold leading-snug text-[#F8FAFC]">
              {block.title}
            </h3>

            <p class="mt-3 text-sm leading-relaxed text-[#CBD5E1] sm:text-[15px] sm:leading-7">
              {block.description}
            </p>
          </FiligreeFrame>
        {/each}
      </div>
    </section>
  {/if}
</div>
