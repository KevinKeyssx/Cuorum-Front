<script lang="ts">
  import {
    MITO_REALIDAD_CATEGORIES,
    PREGUNTAS_MITO_REALIDAD,
    getResultTier,
    type MitoRealidadFiltro,
    type MitoRealidadItem,
    type MitoRealidadResultTier,
  } from '../data/mitoRealidadData';
  import FiligreeFrame from './FiligreeFrame.svelte';
  import GoldIcon from './GoldIcon.svelte';

  interface Props {
    onNotify?: ( message: string ) => void;
  }

  interface AnswerRecord {
    item			: MitoRealidadItem;
    chosenRealidad	: boolean;
    isCorrect		: boolean;
  }

  let { onNotify }: Props = $props();

  let selectedCategory = $state<MitoRealidadFiltro>( 'Todas' );
  let deck = $state<MitoRealidadItem[]>( [ ...PREGUNTAS_MITO_REALIDAD ] );
  let currentIndex = $state<number>( 0 );
  let selectedChoice = $state<boolean | null>( null );
  let score = $state<number>( 0 );
  let streak = $state<number>( 0 );
  let bestStreak = $state<number>( 0 );
  let finished = $state<boolean>( false );
  let history = $state<AnswerRecord[]>( [] );
  let showReview = $state<boolean>( false );
  let sharing = $state<boolean>( false );

  const currentQuestion = $derived<MitoRealidadItem | undefined>( deck[ currentIndex ] );
  const totalQuestions = $derived<number>( deck.length );
  const hasAnswered = $derived<boolean>( selectedChoice !== null );
  const isCurrentCorrect = $derived<boolean>(
    currentQuestion !== undefined && selectedChoice !== null && selectedChoice === currentQuestion.esRealidad
  );
  const progressPercent = $derived<number>(
    totalQuestions > 0
      ? Math.round( ( ( finished ? totalQuestions : currentIndex + ( hasAnswered ? 1 : 0 ) ) / totalQuestions ) * 100 )
      : 0
  );
  const accuracyPercent = $derived<number>(
    totalQuestions > 0 ? Math.round( ( score / totalQuestions ) * 100 ) : 0
  );
  const resultTier = $derived<MitoRealidadResultTier>( getResultTier( score, totalQuestions ) );

  function shuffleItems( items: MitoRealidadItem[] ): MitoRealidadItem[] {
    const copy: MitoRealidadItem[] = [ ...items ];
    for ( let i: number = copy.length - 1; i > 0; i-- ) {
      const j: number = Math.floor( Math.random() * ( i + 1 ) );
      const temp: MitoRealidadItem = copy[ i ];
      copy[ i ] = copy[ j ];
      copy[ j ] = temp;
    }
    return copy;
  }

  function buildDeck( category: MitoRealidadFiltro, shouldShuffle: boolean ): MitoRealidadItem[] {
    const filtered: MitoRealidadItem[] =
      category === 'Todas'
        ? [ ...PREGUNTAS_MITO_REALIDAD ]
        : PREGUNTAS_MITO_REALIDAD.filter( ( item: MitoRealidadItem ): boolean => item.categoria === category );
    return shouldShuffle ? shuffleItems( filtered ) : filtered;
  }

  function resetGame( category: MitoRealidadFiltro = selectedCategory, shouldShuffle: boolean = false ): void {
    selectedCategory = category;
    deck = buildDeck( category, shouldShuffle );
    currentIndex = 0;
    selectedChoice = null;
    score = 0;
    streak = 0;
    bestStreak = 0;
    finished = false;
    history = [];
    showReview = false;
  }

  function handleSelectCategory( category: MitoRealidadFiltro ): void {
    resetGame( category, false );
  }

  function handleAnswer( chosenRealidad: boolean ): void {
    if ( hasAnswered || !currentQuestion ) return;

    selectedChoice = chosenRealidad;
    const isCorrect: boolean = chosenRealidad === currentQuestion.esRealidad;

    if ( isCorrect ) {
      score += 1;
      streak += 1;
      if ( streak > bestStreak ) {
        bestStreak = streak;
      }
    } else {
      streak = 0;
    }

    history = [
      ...history,
      {
        item			: currentQuestion,
        chosenRealidad	: chosenRealidad,
        isCorrect		: isCorrect,
      },
    ];
  }

  function handleNext(): void {
    if ( !hasAnswered ) return;

    if ( currentIndex + 1 < totalQuestions ) {
      currentIndex += 1;
      selectedChoice = null;
    } else {
      finished = true;
    }
  }

  async function handleShareResult(): Promise<void> {
    if ( sharing ) return;
    sharing = true;

    const shareText: string =
      `Jugué "Mito o Realidad" del Quórum de Élderes Barrio La Cisterna y obtuve ${score}/${totalQuestions} (${accuracyPercent} % · ${resultTier.subtitulo}). ¿Cuántas aciertas tú?`;
    const shareUrl: string = typeof window !== 'undefined' ? `${window.location.origin}${window.location.pathname}#mito-realidad` : '';

    try {
      if ( typeof navigator !== 'undefined' && navigator.share ) {
        await navigator.share( {
          title	: 'Mito o Realidad — Quórum de Élderes',
          text	: shareText,
          url	: shareUrl,
        } );
        onNotify?.( 'Resultado compartido con éxito.' );
      } else if ( typeof navigator !== 'undefined' && navigator.clipboard ) {
        await navigator.clipboard.writeText( `${shareText} ${shareUrl}`.trim() );
        onNotify?.( 'Resultado copiado al portapapeles para compartir.' );
      }
    } catch {
      onNotify?.( 'No se pudo compartir en este momento.' );
    } finally {
      sharing = false;
    }
  }
</script>

<section id="mito-realidad" class="scroll-mt-24 mx-auto w-full max-w-6xl overflow-x-clip px-4 sm:px-6">
  <!-- Header -->
  <div class="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
    <div class="min-w-0">
      <p class="flex items-center gap-2 text-xs font-medium tracking-[0.2em] text-[#E5C158]/90 uppercase">
        <GoldIcon name="sparkles" class="h-3.5 w-3.5 shrink-0" />
        <span>Juego Interactivo · Pon a prueba lo que sabes</span>
      </p>
      <h2 class="mt-1 font-display text-3xl font-semibold tracking-wide text-[#E5C158] sm:text-4xl">
        ¿Mito o Realidad?
      </h2>
      <p class="mt-2 max-w-2xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
        Lee cada afirmación sobre el Quórum de Élderes, el Sacerdocio y el Templo, decide si es un mito o una realidad y descubre la respuesta al instante.
      </p>
    </div>

    <div class="flex flex-wrap items-center gap-2.5 self-start lg:self-end">
      <button
        type="button"
        onclick={() => resetGame( selectedCategory, true )}
        class="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg border border-[#D4AF37]/40 bg-[#0F2342] px-4 py-2 text-xs font-medium text-[#E5C158] transition-all duration-200 hover:border-[#E5C158] hover:bg-[#132C50] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-[#E5C158] sm:text-sm"
      >
        <GoldIcon name="shuffle" class="h-4 w-4 shrink-0" />
        <span>Mezclar preguntas</span>
      </button>
    </div>
  </div>

  <!-- Category Filters -->
  <div
    class="mb-6 flex flex-wrap items-center gap-2"
    role="group"
    aria-label="Filtrar preguntas de Mito o Realidad por categoría"
  >
    {#each MITO_REALIDAD_CATEGORIES as category (category.id)}
      <button
        type="button"
        onclick={() => handleSelectCategory( category.id )}
        class="min-h-[38px] cursor-pointer rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#E5C158] sm:text-sm {selectedCategory ===
        category.id
          ? 'border-[#E5C158] bg-[#D4AF37]/20 text-[#F3D98B]'
          : 'border-[#D4AF37]/20 bg-[#0F2342]/75 text-[#CBD5E1] hover:border-[#D4AF37]/50 hover:text-[#F8FAFC]'}"
      >
        {category.label}
      </button>
    {/each}
  </div>

  <!-- Live HUD: Score, Streak & Progress -->
  <div class="mx-auto max-w-3xl">
    <div class="mb-4 grid grid-cols-3 gap-2.5 sm:gap-4">
      <div class="rounded-xl border border-[#D4AF37]/25 bg-[#0F2342]/80 px-3 py-2.5 text-center sm:px-4 sm:py-3">
        <p class="text-[10px] font-medium tracking-[0.14em] text-[#CBD5E1]/75 uppercase sm:text-xs">
          Progreso
        </p>
        <p class="mt-0.5 font-display text-base font-semibold text-[#F8FAFC] sm:text-lg">
          {finished ? totalQuestions : currentIndex + 1} / {totalQuestions}
        </p>
      </div>

      <div class="rounded-xl border border-[#D4AF37]/25 bg-[#0F2342]/80 px-3 py-2.5 text-center sm:px-4 sm:py-3">
        <p class="text-[10px] font-medium tracking-[0.14em] text-[#CBD5E1]/75 uppercase sm:text-xs">
          Aciertos
        </p>
        <p class="mt-0.5 font-display text-base font-semibold text-[#E5C158] sm:text-lg">
          {score}
        </p>
      </div>

      <div
        class="rounded-xl border px-3 py-2.5 text-center transition-colors duration-300 sm:px-4 sm:py-3 {streak >= 2
          ? 'border-[#E5C158]/60 bg-[#D4AF37]/15'
          : 'border-[#D4AF37]/25 bg-[#0F2342]/80'}"
      >
        <p class="text-[10px] font-medium tracking-[0.14em] text-[#CBD5E1]/75 uppercase sm:text-xs">
          Racha
        </p>
        <p class="mt-0.5 inline-flex items-center justify-center gap-1 font-display text-base font-semibold sm:text-lg {streak >= 2 ? 'text-[#F3D98B]' : 'text-[#F8FAFC]'}">
          <GoldIcon name="flame" class="h-4 w-4 shrink-0 {streak >= 2 ? 'text-[#E5C158]' : 'text-[#CBD5E1]/60'}" />
          <span>{streak}</span>
        </p>
      </div>
    </div>

    <!-- Progress Bar + Dot Stepper -->
    <div class="mb-6 space-y-2.5">
      <div class="h-2 w-full overflow-hidden rounded-full bg-[#071224] ring-1 ring-[#D4AF37]/20">
        <div
          class="h-full rounded-full bg-gradient-to-r from-[#B89124] via-[#D4AF37] to-[#F3D98B] transition-all duration-500 ease-out"
          style:width={`${progressPercent}%`}
        ></div>
      </div>

      <div class="flex flex-wrap items-center justify-center gap-1.5" aria-hidden="true">
        {#each deck as card, idx (card.id)}
          {@const record = history[ idx ]}
          <span
            class="h-2 rounded-full transition-all duration-300 {record
              ? record.isCorrect
                ? 'w-4 bg-emerald-400'
                : 'w-4 bg-rose-400/90'
              : !finished && idx === currentIndex
                ? 'w-6 bg-[#E5C158]'
                : 'w-2 bg-[#D4AF37]/25'}"
          ></span>
        {/each}
      </div>
    </div>

    {#if !finished && currentQuestion}
      <!-- ACTIVE QUESTION CARD -->
      <FiligreeFrame class="w-full min-w-0 p-5 sm:p-9">
        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-[#D4AF37]/20 pb-4">
          <span class="inline-flex items-center gap-1.5 rounded-md border border-[#D4AF37]/30 bg-[#0A192F]/80 px-2.5 py-1 text-[11px] font-semibold tracking-wider text-[#E5C158] uppercase">
            {currentQuestion.categoria}
          </span>
          <span class="text-xs font-medium text-[#CBD5E1]/75">
            Afirmación #{currentIndex + 1}
          </span>
        </div>

        <!-- Statement -->
        <div class="my-6 sm:my-8">
          <p class="text-center font-display text-xl leading-snug font-semibold text-[#F8FAFC] sm:text-2xl sm:leading-relaxed">
            “{currentQuestion.afirmacion}”
          </p>
        </div>

        <!-- Choice Buttons (Mito vs Realidad) -->
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
          <button
            type="button"
            disabled={hasAnswered}
            onclick={() => handleAnswer( false )}
            class="group flex min-h-[56px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl border px-5 py-3.5 text-sm font-semibold tracking-wide uppercase transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C158] disabled:cursor-default sm:text-base {hasAnswered
              ? !currentQuestion.esRealidad
                ? 'border-emerald-400/75 bg-emerald-500/20 text-emerald-200 shadow-[0_0_24px_rgba(16,185,129,0.2)]'
                : selectedChoice === false
                  ? 'border-rose-400/75 bg-rose-500/20 text-rose-200'
                  : 'border-[#D4AF37]/15 bg-[#0A192F]/50 text-[#CBD5E1]/45'
              : 'border-rose-400/40 bg-[#0F2342] text-[#F8FAFC] hover:-translate-y-0.5 hover:border-rose-300/80 hover:bg-rose-500/15 active:scale-[0.98]'}"
          >
            <span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-current/30 bg-current/10">
              <GoldIcon name="x" class="h-4 w-4" />
            </span>
            <span>Es un Mito</span>
          </button>

          <button
            type="button"
            disabled={hasAnswered}
            onclick={() => handleAnswer( true )}
            class="group flex min-h-[56px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl border px-5 py-3.5 text-sm font-semibold tracking-wide uppercase transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C158] disabled:cursor-default sm:text-base {hasAnswered
              ? currentQuestion.esRealidad
                ? 'border-emerald-400/75 bg-emerald-500/20 text-emerald-200 shadow-[0_0_24px_rgba(16,185,129,0.2)]'
                : selectedChoice === true
                  ? 'border-rose-400/75 bg-rose-500/20 text-rose-200'
                  : 'border-[#D4AF37]/15 bg-[#0A192F]/50 text-[#CBD5E1]/45'
              : 'border-emerald-400/40 bg-[#0F2342] text-[#F8FAFC] hover:-translate-y-0.5 hover:border-emerald-300/80 hover:bg-emerald-500/15 active:scale-[0.98]'}"
          >
            <span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-current/30 bg-current/10">
              <GoldIcon name="check" class="h-4 w-4" />
            </span>
            <span>Es Realidad</span>
          </button>
        </div>

        <!-- Immediate Feedback & Explanation -->
        {#if hasAnswered}
          <div
            role="status"
            aria-live="polite"
            class="mt-6 rounded-xl border p-4 sm:p-5 {isCurrentCorrect
              ? 'border-emerald-400/45 bg-emerald-950/35'
              : 'border-rose-400/45 bg-rose-950/30'}"
          >
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-2">
                <span
                  class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full {isCurrentCorrect
                    ? 'bg-emerald-500/25 text-emerald-300'
                    : 'bg-rose-500/25 text-rose-300'}"
                >
                  <GoldIcon name={isCurrentCorrect ? 'check' : 'x'} class="h-3.5 w-3.5" />
                </span>
                <p class="font-display text-sm font-semibold sm:text-base {isCurrentCorrect ? 'text-emerald-200' : 'text-rose-200'}">
                  {isCurrentCorrect ? '¡Correcto! Muy bien' : '¡Casi! Aquí está la respuesta'}
                </p>
              </div>

              <span
                class="rounded-md border px-2.5 py-0.5 text-xs font-bold tracking-wider uppercase {currentQuestion.esRealidad
                  ? 'border-emerald-400/50 bg-emerald-500/20 text-emerald-200'
                  : 'border-[#E5C158]/50 bg-[#D4AF37]/20 text-[#F3D98B]'}"
              >
                {currentQuestion.etiqueta}
              </span>
            </div>

            <p class="mt-3 border-l-2 border-[#D4AF37]/60 pl-3.5 text-sm leading-relaxed text-[#E2E8F0] sm:text-base sm:leading-7">
              {currentQuestion.explicacion}
            </p>

            <div class="mt-5 flex justify-end">
              <button
                type="button"
                onclick={handleNext}
                class="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-2.5 text-sm font-semibold text-[#0A192F] shadow-[0_8px_24px_rgba(212,175,55,0.28)] transition-all duration-200 hover:bg-[#E5C158] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3D98B] sm:w-auto"
              >
                <span>{currentIndex + 1 < totalQuestions ? 'Siguiente afirmación' : 'Ver mi resultado final'}</span>
                <GoldIcon name="chevronRight" class="h-4 w-4 shrink-0" />
              </button>
            </div>
          </div>
        {/if}
      </FiligreeFrame>
    {:else if finished}
      <!-- FINAL RESULTS SCREEN -->
      <FiligreeFrame class="w-full min-w-0 p-6 text-center sm:p-10">
        <div class="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#E5C158]/50 bg-[#D4AF37]/15 text-[#E5C158] shadow-[0_0_32px_rgba(212,175,55,0.2)]">
          <GoldIcon name="trophy" class="h-8 w-8" />
        </div>

        <div class="mt-4">
          <span class="inline-block rounded-full border px-3.5 py-1 text-xs font-semibold tracking-wider uppercase {resultTier.badgeColor}">
            {resultTier.subtitulo}
          </span>
        </div>

        <h3 class="mt-3 font-display text-2xl font-bold text-[#E5C158] sm:text-3xl">
          {resultTier.titulo}
        </h3>

        <p class="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
          {resultTier.mensaje}
        </p>

        <!-- Final Stats -->
        <div class="mx-auto mt-6 grid max-w-lg grid-cols-3 gap-2.5 sm:gap-4">
          <div class="rounded-xl border border-[#D4AF37]/30 bg-[#0A192F]/80 p-3 sm:p-4">
            <p class="text-[10px] font-medium tracking-wider text-[#CBD5E1]/75 uppercase sm:text-xs">Puntaje</p>
            <p class="mt-1 font-display text-xl font-bold text-[#E5C158] sm:text-2xl">
              {score}/{totalQuestions}
            </p>
          </div>
          <div class="rounded-xl border border-[#D4AF37]/30 bg-[#0A192F]/80 p-3 sm:p-4">
            <p class="text-[10px] font-medium tracking-wider text-[#CBD5E1]/75 uppercase sm:text-xs">Precisión</p>
            <p class="mt-1 font-display text-xl font-bold text-[#F8FAFC] sm:text-2xl">
              {accuracyPercent}%
            </p>
          </div>
          <div class="rounded-xl border border-[#D4AF37]/30 bg-[#0A192F]/80 p-3 sm:p-4">
            <p class="text-[10px] font-medium tracking-wider text-[#CBD5E1]/75 uppercase sm:text-xs">Mejor racha</p>
            <p class="mt-1 inline-flex items-center justify-center gap-1 font-display text-xl font-bold text-[#F3D98B] sm:text-2xl">
              <GoldIcon name="flame" class="h-4 w-4 shrink-0 text-[#E5C158]" />
              <span>{bestStreak}</span>
            </p>
          </div>
        </div>

        <!-- Final Actions -->
        <div class="mt-7 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
          <button
            type="button"
            onclick={() => resetGame( selectedCategory, true )}
            class="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-3 text-sm font-semibold text-[#0A192F] shadow-[0_10px_28px_rgba(212,175,55,0.28)] transition-all duration-200 hover:bg-[#E5C158] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3D98B] sm:w-auto"
          >
            <GoldIcon name="rotate" class="h-4 w-4 shrink-0" />
            <span>Jugar de nuevo (mezclar)</span>
          </button>

          <button
            type="button"
            onclick={handleShareResult}
            disabled={sharing}
            class="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/50 bg-[#132C50] px-5 py-3 text-sm font-medium text-[#F8FAFC] transition-all duration-200 hover:border-[#E5C158] hover:bg-[#1B3B68] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-[#E5C158] sm:w-auto"
          >
            <GoldIcon name="share" class="h-4 w-4 shrink-0 text-[#E5C158]" />
            <span>Compartir resultado</span>
          </button>

          <button
            type="button"
            onclick={() => ( showReview = !showReview )}
            class="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/25 bg-[#0F2342] px-5 py-3 text-sm font-medium text-[#CBD5E1] transition-all duration-200 hover:border-[#D4AF37]/60 hover:text-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-[#E5C158] sm:w-auto"
          >
            <GoldIcon name="eye" class="h-4 w-4 shrink-0 text-[#E5C158]" />
            <span>{showReview ? 'Ocultar resumen' : 'Repasar respuestas'}</span>
          </button>
        </div>

        <!-- Optional Answer Review -->
        {#if showReview}
          <div class="mt-7 space-y-3 border-t border-[#D4AF37]/20 pt-6 text-left">
            {#each history as entry, idx (entry.item.id)}
              <div class="rounded-xl border border-[#D4AF37]/20 bg-[#0A192F]/75 p-4">
                <div class="flex flex-wrap items-start justify-between gap-2">
                  <p class="min-w-0 flex-1 text-sm font-semibold text-[#F8FAFC]">
                    {idx + 1}. {entry.item.afirmacion}
                  </p>
                  <span
                    class="shrink-0 rounded-md border px-2 py-0.5 text-[11px] font-semibold uppercase {entry.isCorrect
                      ? 'border-emerald-400/45 bg-emerald-500/15 text-emerald-300'
                      : 'border-rose-400/45 bg-rose-500/15 text-rose-300'}"
                  >
                    {entry.isCorrect ? 'Acertaste' : 'Fallaste'} · {entry.item.etiqueta}
                  </span>
                </div>
                <p class="mt-2 text-xs leading-relaxed text-[#CBD5E1] sm:text-sm">
                  {entry.item.explicacion}
                </p>
              </div>
            {/each}
          </div>
        {/if}
      </FiligreeFrame>
    {/if}
  </div>
</section>
