<script lang="ts">
  import { ARTWORK_ASSETS } from '../data/tripticoData';
  import GoldIcon from './GoldIcon.svelte';

  type LightboxSide = 'exterior' | 'interior';

  interface LightboxPanel {
    id			: string;
    shortTitle	: string;
    title		: string;
    bgPosition	: string;
  }

  interface Props {
    open		: boolean;
    initialSide?: LightboxSide;
    onClose		: () => void;
  }

  const EXTERIOR_PANELS: LightboxPanel[] = [
    {
      id			: 'portada',
      shortTitle	: 'Portada',
      title			: 'Portada · Puertas Abiertas',
      bgPosition	: '100% 50%',
    },
    {
      id			: 'contraportada',
      shortTitle	: 'Invitación',
      title			: 'Contraportada · ¡Te Invitamos a Asistir!',
      bgPosition	: '50% 50%',
    },
    {
      id			: 'faq',
      shortTitle	: 'Preguntas',
      title			: 'Solapa · Preguntas Frecuentes',
      bgPosition	: '0% 50%',
    },
  ];

  const INTERIOR_PANELS: LightboxPanel[] = [
    {
      id			: 'cara-1',
      shortTitle	: 'Cara 1',
      title			: 'Cara 1 · Qué es el Quórum y el Sacerdocio',
      bgPosition	: '0% 50%',
    },
    {
      id			: 'cara-2',
      shortTitle	: 'Cara 2',
      title			: 'Cara 2 · Nuestros 4 Pilares',
      bgPosition	: '50% 50%',
    },
    {
      id			: 'cara-3',
      shortTitle	: 'Cara 3',
      title			: 'Cara 3 · Ministración y Templo',
      bgPosition	: '100% 50%',
    },
  ];

  let { open, initialSide = 'exterior', onClose }: Props = $props();

  let activeSide = $state<LightboxSide>( 'exterior' );
  let exteriorIndex = $state<number>( 0 );
  let interiorIndex = $state<number>( 0 );
  let touchStartX = $state<number | null>( null );
  let touchStartY = $state<number | null>( null );

  const isInterior = $derived<boolean>( activeSide === 'interior' );
  const activePanels = $derived<LightboxPanel[]>( isInterior ? INTERIOR_PANELS : EXTERIOR_PANELS );
  const activeIndex = $derived<number>( isInterior ? interiorIndex : exteriorIndex );
  const currentPanel = $derived<LightboxPanel>( activePanels[ activeIndex ] );

  $effect( () => {
    if ( open ) {
      activeSide = initialSide;
      exteriorIndex = 0;
      interiorIndex = 0;
    }
  } );

  $effect( () => {
    if ( !open ) return;

    const previousOverflow: string = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKeydown( event: KeyboardEvent ): void {
      if ( event.key === 'Escape' ) {
        onClose();
      } else if ( event.key === 'ArrowRight' ) {
        event.preventDefault();
        goNext();
      } else if ( event.key === 'ArrowLeft' ) {
        event.preventDefault();
        goPrev();
      }
    }

    window.addEventListener( 'keydown', handleKeydown );

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener( 'keydown', handleKeydown );
    };
  } );

  function setActiveIndex( nextIndex: number ): void {
    const total: number = activePanels.length;
    const normalized: number = ( nextIndex + total ) % total;
    if ( isInterior ) {
      interiorIndex = normalized;
    } else {
      exteriorIndex = normalized;
    }
  }

  function goPrev(): void {
    setActiveIndex( activeIndex - 1 );
  }

  function goNext(): void {
    setActiveIndex( activeIndex + 1 );
  }

  function flipSide(): void {
    activeSide = isInterior ? 'exterior' : 'interior';
  }

  function handleTouchStart( event: TouchEvent ): void {
    const touch: Touch | undefined = event.touches[ 0 ];
    if ( !touch ) return;
    touchStartX = touch.clientX;
    touchStartY = touch.clientY;
  }

  function handleTouchEnd( event: TouchEvent ): void {
    if ( touchStartX === null || touchStartY === null ) return;
    const touch: Touch | undefined = event.changedTouches[ 0 ];
    if ( !touch ) {
      touchStartX = null;
      touchStartY = null;
      return;
    }

    const deltaX: number = touch.clientX - touchStartX;
    const deltaY: number = touch.clientY - touchStartY;

    if ( Math.abs( deltaX ) > 42 && Math.abs( deltaX ) > Math.abs( deltaY ) ) {
      if ( deltaX < 0 ) {
        goNext();
      } else {
        goPrev();
      }
    }

    touchStartX = null;
    touchStartY = null;
  }

  function handleBackdropClick( event: MouseEvent ): void {
    if ( event.target === event.currentTarget ) {
      onClose();
    }
  }
</script>

{#if open}
  <!-- svelte-ignore a11y_click_events_have_key_events -->
  <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
  <div
    class="fixed inset-0 z-50 flex items-center justify-center bg-[#040B16]/95 p-1.5 backdrop-blur-md sm:p-4"
    role="dialog"
    aria-modal="true"
    aria-label="Visor ampliado cara por cara del tríptico"
    tabindex="-1"
    onclick={handleBackdropClick}
  >
    <div class="relative flex max-h-[98dvh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#D4AF37]/45 bg-[#0A192F]/95 shadow-[0_24px_80px_rgba(0,0,0,0.75)]">
      <!-- Compact Top Bar -->
      <div class="flex items-center justify-between gap-2 border-b border-[#D4AF37]/20 px-3 py-2 sm:px-5 sm:py-2.5">
        <div class="flex min-w-0 items-center gap-2">
          <span class="shrink-0 rounded border border-[#D4AF37]/40 bg-[#D4AF37]/15 px-1.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#E5C158] uppercase">
            {isInterior ? 'Interior' : 'Exterior'}
          </span>
          <p class="truncate font-display text-xs font-semibold text-[#F8FAFC] sm:text-sm">
            {currentPanel.title}
          </p>
        </div>

        <button
          type="button"
          onclick={onClose}
          aria-label="Cerrar visor ampliado"
          class="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#D4AF37]/35 bg-[#0F2342] text-[#F8FAFC] transition-colors hover:border-[#E5C158] hover:bg-[#1B3B68] focus-visible:outline-2 focus-visible:outline-[#E5C158] sm:h-9 sm:w-9"
        >
          <GoldIcon name="x" class="h-4 w-4 sm:h-5 sm:w-5" />
        </button>
      </div>

      <!-- Maximized Single-Panel Stage with Slim Translucent Edge Arrows & 3D Flip -->
      <div
        class="relative flex flex-1 items-center justify-center px-1 py-2 sm:px-4 sm:py-3"
        role="region"
        aria-label="Área deslizable de caras del tríptico"
        ontouchstart={handleTouchStart}
        ontouchend={handleTouchEnd}
      >
        <!-- Slim Translucent Left Arrow -->
        <button
          type="button"
          onclick={goPrev}
          aria-label="Ver cara anterior"
          class="absolute top-1/2 left-1.5 z-20 inline-flex h-24 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#D4AF37]/25 bg-[#0A192F]/45 text-[#E5C158]/90 backdrop-blur-md transition-all duration-200 hover:border-[#E5C158]/70 hover:bg-[#0F2342]/75 hover:text-[#F3D98B] active:scale-95 focus-visible:outline-2 focus-visible:outline-[#E5C158] sm:left-3 sm:h-28 sm:w-9"
        >
          <GoldIcon name="chevronLeft" class="h-4 w-4 sm:h-5 sm:w-5" />
        </button>

        <!-- 3D Flip Container for Maximized Single Vertical Panel -->
        <div class="perspective-1400 flex items-center justify-center">
          <div
            class="preserve-3d relative aspect-[0.471/1] h-[min(80dvh,740px)] max-w-[92vw] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:h-[min(80dvh,760px)]"
            style:transform={`rotateY(${isInterior ? 180 : 0}deg)`}
          >
            <!-- EXTERIOR SIDE (Front of 3D Flip) -->
            <div class="backface-hidden absolute inset-0 overflow-hidden rounded-xl border border-[#D4AF37]/55 bg-[#071224] shadow-[0_18px_48px_rgba(0,0,0,0.65)]">
              <div
                class="flex h-full w-[300%] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style:transform={`translateX(-${exteriorIndex * ( 100 / 3 )}%)`}
              >
                {#each EXTERIOR_PANELS as panel (panel.id)}
                  <div
                    class="h-full w-1/3 shrink-0 bg-cover bg-no-repeat"
                    style:background-image={`url(${ARTWORK_ASSETS.frontExterior})`}
                    style:background-size="300% 100%"
                    style:background-position={panel.bgPosition}
                    role="img"
                    aria-label={panel.title}
                  ></div>
                {/each}
              </div>
            </div>

            <!-- INTERIOR SIDE (Back of 3D Flip) -->
            <div class="backface-hidden rotate-y-180 absolute inset-0 overflow-hidden rounded-xl border border-[#D4AF37]/55 bg-[#071224] shadow-[0_18px_48px_rgba(0,0,0,0.65)]">
              <div
                class="flex h-full w-[300%] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style:transform={`translateX(-${interiorIndex * ( 100 / 3 )}%)`}
              >
                {#each INTERIOR_PANELS as panel (panel.id)}
                  <div
                    class="h-full w-1/3 shrink-0 bg-cover bg-no-repeat"
                    style:background-image={`url(${ARTWORK_ASSETS.insideInterior})`}
                    style:background-size="300% 100%"
                    style:background-position={panel.bgPosition}
                    role="img"
                    aria-label={panel.title}
                  ></div>
                {/each}
              </div>
            </div>
          </div>
        </div>

        <!-- Slim Translucent Right Arrow -->
        <button
          type="button"
          onclick={goNext}
          aria-label="Ver siguiente cara"
          class="absolute top-1/2 right-1.5 z-20 inline-flex h-24 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#D4AF37]/25 bg-[#0A192F]/45 text-[#E5C158]/90 backdrop-blur-md transition-all duration-200 hover:border-[#E5C158]/70 hover:bg-[#0F2342]/75 hover:text-[#F3D98B] active:scale-95 focus-visible:outline-2 focus-visible:outline-[#E5C158] sm:right-3 sm:h-28 sm:w-9"
        >
          <GoldIcon name="chevronRight" class="h-4 w-4 sm:h-5 sm:w-5" />
        </button>
      </div>

      <!-- Single Compact Bottom Row: Panel Pills + Inline Flip Button -->
      <div class="flex items-center justify-between gap-1.5 border-t border-[#D4AF37]/20 bg-[#071224]/80 px-2.5 py-2 sm:px-4 sm:py-2.5">
        <div
          class="flex min-w-0 flex-1 items-center gap-1 sm:gap-1.5"
          role="tablist"
          aria-label="Seleccionar cara del tríptico"
        >
          {#each activePanels as panel, idx (panel.id)}
            <button
              type="button"
              role="tab"
              aria-selected={activeIndex === idx}
              onclick={() => setActiveIndex( idx )}
              class="min-h-[34px] flex-1 cursor-pointer truncate rounded-md border px-2 py-1 text-[11px] font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#E5C158] sm:flex-none sm:px-3 sm:text-xs {activeIndex ===
              idx
                ? 'border-[#E5C158] bg-[#D4AF37] font-semibold text-[#0A192F]'
                : 'border-[#D4AF37]/25 bg-[#0F2342] text-[#CBD5E1] hover:border-[#D4AF37]/55 hover:text-[#F8FAFC]'}"
            >
              {panel.shortTitle}
            </button>
          {/each}
        </div>

        <button
          type="button"
          onclick={flipSide}
          aria-label={isInterior ? 'Voltear al Exterior' : 'Voltear al Interior'}
          class="inline-flex min-h-[34px] shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-md border border-[#E5C158]/60 bg-[#132C50] px-2.5 py-1 text-[11px] font-semibold text-[#E5C158] transition-all duration-200 hover:border-[#F3D98B] hover:bg-[#1B3B68] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-[#E5C158] sm:px-3.5 sm:text-xs"
        >
          <GoldIcon name="rotate" class="h-3.5 w-3.5 shrink-0" />
          <span>{isInterior ? 'Exterior' : 'Interior'}</span>
        </button>
      </div>
    </div>
  </div>
{/if}
