<script lang="ts">
  import {
    QUESTION_CATEGORIES,
    UNFILTERED_QUESTIONS,
    type QuestionCategory,
  } from '../data/tripticoData';
  import FiligreeFrame from './FiligreeFrame.svelte';
  import GoldIcon from './GoldIcon.svelte';

  type DeckMode = 'mazo' | 'cuadricula';

  let mode = $state<DeckMode>('mazo');
  let activeCategory = $state<QuestionCategory>('todas');
  let currentIndex = $state(0);
  let deckFlipped = $state(false);
  let isDealing = $state(false);
  let seenIds = $state<number[]>([UNFILTERED_QUESTIONS[0].id]);
  let flippedGridIds = $state<number[]>([]);

  const filteredQuestions = $derived(
    activeCategory === 'todas'
      ? UNFILTERED_QUESTIONS
      : UNFILTERED_QUESTIONS.filter((q) => q.category === activeCategory)
  );

  const activeCard = $derived(UNFILTERED_QUESTIONS[currentIndex]);

  function drawRandomCard() {
    if (isDealing) return;
    isDealing = true;
    deckFlipped = false;

    const unseen = UNFILTERED_QUESTIONS.filter((q) => !seenIds.includes(q.id));
    const pool = unseen.length > 0 ? unseen : UNFILTERED_QUESTIONS.filter((q) => q.id !== activeCard.id);
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    const nextIdx = UNFILTERED_QUESTIONS.findIndex((q) => q.id === chosen.id);

    setTimeout(() => {
      currentIndex = nextIdx >= 0 ? nextIdx : 0;
      if (unseen.length === 0) {
        seenIds = [UNFILTERED_QUESTIONS[currentIndex].id];
      } else {
        seenIds = [...seenIds, UNFILTERED_QUESTIONS[currentIndex].id];
      }
      isDealing = false;
    }, 220);
  }

  function stepCard(direction: -1 | 1) {
    if (isDealing) return;
    isDealing = true;
    deckFlipped = false;

    setTimeout(() => {
      currentIndex = (currentIndex + direction + UNFILTERED_QUESTIONS.length) % UNFILTERED_QUESTIONS.length;
      const id = UNFILTERED_QUESTIONS[currentIndex].id;
      if (!seenIds.includes(id)) {
        seenIds = [...seenIds, id];
      }
      isDealing = false;
    }, 180);
  }

  function toggleGridCard(id: number) {
    if (flippedGridIds.includes(id)) {
      flippedGridIds = flippedGridIds.filter((item) => item !== id);
    } else {
      flippedGridIds = [...flippedGridIds, id];
    }
  }

  function flipAllFiltered(reveal: boolean) {
    if (reveal) {
      flippedGridIds = filteredQuestions.map((q) => q.id);
    } else {
      flippedGridIds = [];
    }
  }
</script>

<section id="preguntas" class="scroll-mt-24 mx-auto max-w-6xl px-4 sm:px-6">
  <!-- Header & Mode Switcher -->
  <div class="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
    <div>
      <p class="text-xs font-medium tracking-[0.2em] text-[#E5C158]/90 uppercase">
        Tarjetas Interactivas · {UNFILTERED_QUESTIONS.length} Preguntas Reales
      </p>
      <h2 class="mt-1 font-display text-3xl font-semibold tracking-wide text-[#E5C158] sm:text-4xl">
        Preguntas sin Filtro
      </h2>
      <p class="mt-2 max-w-xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
        Saca una tarjeta al azar y voltéala para conocer respuestas claras y directas sobre nuestra fe, el sacerdocio y el servicio en el barrio.
      </p>
    </div>

    <div
      class="inline-flex self-start rounded-lg border border-[#D4AF37]/30 bg-[#0F2342] p-1 lg:self-end"
      role="tablist"
      aria-label="Modo de visualización de Preguntas sin Filtro"
    >
      <button
        type="button"
        role="tab"
        aria-selected={mode === 'mazo'}
        onclick={() => (mode = 'mazo')}
        class="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-md px-4 py-2 text-xs font-medium whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#E5C158] sm:text-sm {mode ===
        'mazo'
          ? 'bg-[#D4AF37] text-[#0A192F] font-semibold shadow-sm'
          : 'text-[#CBD5E1] hover:text-[#F8FAFC]'}"
      >
        <GoldIcon name="layers" class="h-4 w-4" />
        <span>Mazo al azar</span>
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={mode === 'cuadricula'}
        onclick={() => (mode = 'cuadricula')}
        class="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-md px-4 py-2 text-xs font-medium whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#E5C158] sm:text-sm {mode ===
        'cuadricula'
          ? 'bg-[#D4AF37] text-[#0A192F] font-semibold shadow-sm'
          : 'text-[#CBD5E1] hover:text-[#F8FAFC]'}"
      >
        <GoldIcon name="grid" class="h-4 w-4" />
        <span>Explorar las {UNFILTERED_QUESTIONS.length}</span>
      </button>
    </div>
  </div>

  {#if mode === 'mazo'}
    <!-- INTERACTIVE 3D SHUFFLE & FLIP CARD DECK -->
    <div class="mx-auto max-w-xl">
      <!-- Progress & Category Quiet Metadata -->
      <div class="mb-4 flex items-center justify-between text-xs text-[#CBD5E1]">
        <span>
          {activeCard.categoryLabel}
        </span>
        <span class="tabular-nums font-medium text-[#E5C158]">
          Tarjeta {currentIndex + 1} de {UNFILTERED_QUESTIONS.length}
        </span>
      </div>

      <!-- Stacked Card Visual Stage -->
      <div class="perspective-1400 relative py-3">
        <!-- Decorative stacked cards beneath to evoke a real physical deck -->
        <div
          class="pointer-events-none absolute inset-x-4 top-6 bottom-0 rounded-xl border border-[#D4AF37]/20 bg-[#0F2342]/85 transition-transform duration-300 {isDealing
            ? 'translate-y-1 rotate-2'
            : 'translate-y-2 rotate-1'}"
          aria-hidden="true"
        ></div>
        <div
          class="pointer-events-none absolute inset-x-2 top-5 bottom-1 rounded-xl border border-[#D4AF37]/25 bg-[#132C50]/75 transition-transform duration-300 {isDealing
            ? '-translate-y-1 -rotate-2'
            : 'translate-y-1 -rotate-1'}"
          aria-hidden="true"
        ></div>

        <!-- Active Interactive 3D Flippable Card -->
        <button
          type="button"
          onclick={() => (deckFlipped = !deckFlipped)}
          aria-pressed={deckFlipped}
          aria-label={deckFlipped
            ? 'Volver a ver la pregunta'
            : 'Voltear tarjeta para ver la respuesta'}
          class="preserve-3d relative block min-h-[340px] w-full cursor-pointer text-left transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5C158] sm:min-h-[360px]"
          style:transform={`${deckFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'} ${
            isDealing ? 'scale(0.94) translateY(-10px)' : 'scale(1) translateY(0)'
          }`}
          style:opacity={isDealing ? 0.35 : 1}
        >
          <!-- FRONT FACE (QUESTION) -->
          <div class="backface-hidden absolute inset-0">
            <FiligreeFrame class="flex h-full flex-col justify-between bg-gradient-to-b from-[#132C50] to-[#0B1C36] p-7 sm:p-10">
              <div class="flex items-center justify-between text-xs text-[#CBD5E1]/80">
                <span class="font-medium tracking-[0.16em] text-[#E5C158]/85 uppercase">
                  Pregunta {String(activeCard.id).padStart(2, '0')}
                </span>
                <span>Toca para voltear</span>
              </div>

              <div class="my-auto py-6 text-center">
                <h3 class="font-display text-2xl font-semibold leading-snug text-[#E5C158] sm:text-3xl sm:leading-tight">
                  {activeCard.question}
                </h3>
                <p class="mt-5 text-xs font-medium tracking-wide text-[#CBD5E1]/90">
                  Haz clic o toca la tarjeta para descubrir la respuesta
                </p>
              </div>

              <div class="flex items-center justify-center gap-2 border-t border-[#D4AF37]/20 pt-3 text-[11px] font-medium tracking-wider text-[#D4AF37]/80">
                <span>Quórum de Élderes</span>
                <span aria-hidden="true">·</span>
                <span>Barrio La Cisterna</span>
              </div>
            </FiligreeFrame>
          </div>

          <!-- BACK FACE (ANSWER) -->
          <div class="backface-hidden rotate-y-180 absolute inset-0">
            <FiligreeFrame class="flex h-full flex-col justify-between bg-gradient-to-b from-[#0F2342] to-[#0A192F] p-7 sm:p-10">
              <div class="flex items-center justify-between text-xs text-[#CBD5E1]/80">
                <span class="font-medium tracking-[0.16em] text-[#E5C158] uppercase">
                  Respuesta
                </span>
                <span>Toca para ver la pregunta</span>
              </div>

              <div class="my-auto py-4 text-center">
                <p class="font-display text-sm font-semibold text-[#E5C158]/90 sm:text-base">
                  {activeCard.question}
                </p>
                <div class="mx-auto my-3 h-px w-16 bg-[#D4AF37]/40" aria-hidden="true"></div>
                <p class="text-sm leading-relaxed text-[#F8FAFC] sm:text-base sm:leading-7">
                  {activeCard.answer}
                </p>
              </div>

              <div class="flex items-center justify-center gap-2 border-t border-[#D4AF37]/20 pt-3 text-[11px] font-medium tracking-wider text-[#D4AF37]/80">
                <span>Quórum de Élderes</span>
                <span aria-hidden="true">·</span>
                <span>Barrio La Cisterna</span>
              </div>
            </FiligreeFrame>
          </div>
        </button>
      </div>

      <!-- Deck Action Controls -->
      <div class="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
        <div class="flex w-full items-center justify-between gap-2 sm:w-auto">
          <button
            type="button"
            onclick={() => stepCard(-1)}
            class="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-lg border border-[#D4AF37]/35 bg-[#132C50] px-3 text-[#E5C158] transition-colors hover:border-[#E5C158] hover:bg-[#1B3B68] focus-visible:outline-2 focus-visible:outline-[#E5C158]"
            aria-label="Pregunta anterior"
          >
            <GoldIcon name="chevronLeft" class="h-5 w-5" />
          </button>

          <button
            type="button"
            onclick={() => (deckFlipped = !deckFlipped)}
            class="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/35 bg-[#132C50] px-4 py-2 text-sm font-medium text-[#F8FAFC] whitespace-nowrap transition-colors hover:border-[#E5C158] hover:bg-[#1B3B68] focus-visible:outline-2 focus-visible:outline-[#E5C158] sm:flex-initial"
          >
            <GoldIcon name="rotate" class="h-4 w-4 text-[#E5C158]" />
            <span>{deckFlipped ? 'Ver pregunta' : 'Ver respuesta'}</span>
          </button>

          <button
            type="button"
            onclick={() => stepCard(1)}
            class="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-lg border border-[#D4AF37]/35 bg-[#132C50] px-3 text-[#E5C158] transition-colors hover:border-[#E5C158] hover:bg-[#1B3B68] focus-visible:outline-2 focus-visible:outline-[#E5C158]"
            aria-label="Siguiente pregunta"
          >
            <GoldIcon name="chevronRight" class="h-5 w-5" />
          </button>
        </div>

        <button
          type="button"
          onclick={drawRandomCard}
          class="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-2.5 text-sm font-semibold text-[#0A192F] whitespace-nowrap shadow-[0_8px_24px_rgba(212,175,55,0.25)] transition-all duration-200 hover:bg-[#E5C158] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3D98B] sm:w-auto"
        >
          <GoldIcon name="shuffle" class="h-4 w-4" />
          <span>Sacar otra pregunta al azar</span>
        </button>
      </div>
    </div>
  {:else}
    <!-- FILTERABLE EXPLORE-ALL CARDS GRID -->
    <div>
      <div class="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div
          class="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label="Filtrar preguntas por tema"
        >
          {#each QUESTION_CATEGORIES as cat (cat.id)}
            <button
              type="button"
              onclick={() => (activeCategory = cat.id)}
              class="min-h-[40px] cursor-pointer rounded-md border px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#E5C158] sm:text-sm {activeCategory ===
              cat.id
                ? 'border-[#E5C158] bg-[#D4AF37] text-[#0A192F] font-semibold'
                : 'border-[#D4AF37]/25 bg-[#0F2342] text-[#CBD5E1] hover:border-[#D4AF37]/55 hover:text-[#F8FAFC]'}"
            >
              {cat.label}
            </button>
          {/each}
        </div>

        <button
          type="button"
          onclick={() => flipAllFiltered(flippedGridIds.length < filteredQuestions.length)}
          class="min-h-[40px] cursor-pointer text-xs font-medium text-[#E5C158] underline decoration-[#D4AF37]/40 underline-offset-4 transition-colors hover:text-[#F3D98B] sm:text-sm"
        >
          {flippedGridIds.length < filteredQuestions.length
            ? 'Mostrar todas las respuestas'
            : 'Voltear todas a preguntas'}
        </button>
      </div>

      <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {#each filteredQuestions as card (card.id)}
          {@const isFlipped = flippedGridIds.includes(card.id)}
          <div class="perspective-1400">
            <button
              type="button"
              onclick={() => toggleGridCard(card.id)}
              aria-pressed={isFlipped}
              class="preserve-3d relative block min-h-[270px] w-full cursor-pointer text-left transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C158]"
              style:transform={isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'}
            >
              <!-- Grid Front -->
              <div class="backface-hidden absolute inset-0">
                <FiligreeFrame
                  subtle
                  class="flex h-full flex-col justify-between bg-[#132C50]/90 p-6 transition-colors duration-200 hover:border-[#E5C158]/60"
                >
                  <div class="flex items-center justify-between text-[11px] text-[#CBD5E1]/75">
                    <span>{card.categoryLabel}</span>
                    <span class="tabular-nums text-[#D4AF37]">{String(card.id).padStart(2, '0')}</span>
                  </div>

                  <h3 class="my-auto py-3 text-center font-display text-lg font-semibold leading-snug text-[#E5C158]">
                    {card.question}
                  </h3>

                  <div class="flex items-center justify-between border-t border-[#D4AF37]/20 pt-3 text-[11px] text-[#CBD5E1]/80">
                    <span>Tocar para leer</span>
                    <span class="text-[#D4AF37]/80">Quórum · La Cisterna</span>
                  </div>
                </FiligreeFrame>
              </div>

              <!-- Grid Back -->
              <div class="backface-hidden rotate-y-180 absolute inset-0">
                <FiligreeFrame
                  class="flex h-full flex-col justify-between bg-[#0F2342] p-6"
                >
                  <div class="flex items-center justify-between text-[11px] text-[#E5C158]">
                    <span>Respuesta {String(card.id).padStart(2, '0')}</span>
                    <span class="text-[#CBD5E1]/75">Volver</span>
                  </div>

                  <p class="my-auto py-2 text-sm leading-relaxed text-[#F8FAFC]">
                    {card.answer}
                  </p>

                  <div class="border-t border-[#D4AF37]/20 pt-2.5 text-center text-[11px] text-[#D4AF37]/80">
                    Quórum de Élderes · Barrio La Cisterna
                  </div>
                </FiligreeFrame>
              </div>
            </button>
          </div>
        {/each}
      </div>
    </div>
  {/if}
</section>
