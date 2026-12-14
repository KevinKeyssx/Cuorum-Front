<script lang="ts">
  import { ARTWORK_ASSETS } from '../data/tripticoData';
  import GoldIcon from './GoldIcon.svelte';

  type FoldState = 'cerrado' | 'semi' | 'abierto';

  interface Props {
    onSelectSection?: (sectionId: string) => void;
  }

  let { onSelectSection }: Props = $props();

  let foldState = $state<FoldState>('semi');
  let showingBack = $state(false);
  let zoomOpen = $state(false);
  let zoomSide = $state<'interior' | 'exterior'>('exterior');
  let pointerTiltX = $state(0);
  let pointerTiltY = $state(0);
  let imageError = $state(false);

  const isClosed = $derived(foldState === 'cerrado');

  // Exact parallel plane angles when closed (180° / -180°) so wings never intersect in 3D space.
  const leftWingAngle = $derived.by(() => {
    if (foldState === 'cerrado') return 180;
    if (foldState === 'semi') return showingBack ? -22 : 24;
    return 0;
  });

  const rightWingAngle = $derived.by(() => {
    if (foldState === 'cerrado') return -180;
    if (foldState === 'semi') return showingBack ? 22 : -24;
    return 0;
  });

  // World-space Z offsets applied BEFORE rotateY so layers stack cleanly:
  // Center sheet = Z 0px (back cover at -0.5px), Right flap = Z +5px, Left front cover = Z +10px.
  const leftWingZ = $derived(isClosed ? 10 : 0);
  const rightWingZ = $derived(isClosed ? 5 : 0);

  // Staggered physical fold timing:
  // Closing: Right flap tucks in first (0ms), Left cover closes over it second (140ms).
  // Opening: Left cover swings open first (0ms), Right flap unfolds second (140ms).
  const leftWingDelay = $derived(isClosed ? '140ms' : '0ms');
  const rightWingDelay = $derived(isClosed ? '0ms' : '140ms');

  // Full 180° brochure rotation works in ALL fold states — including closed (Portada <-> Contraportada)!
  const brochureRotateY = $derived(showingBack ? 180 : 0);

  const stageTransform = $derived(
    `rotateX(${pointerTiltX}deg) rotateY(${brochureRotateY + pointerTiltY}deg)`
  );

  function handlePointerMove(event: PointerEvent) {
    if (event.pointerType === 'touch') return;
    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    pointerTiltY = Math.max(-7, Math.min(7, x * 12));
    pointerTiltX = Math.max(-4, Math.min(4, -y * 7));
  }

  function handlePointerLeave() {
    pointerTiltX = 0;
    pointerTiltY = 0;
  }

  function setFold(next: FoldState) {
    foldState = next;
  }

  function toggleBackSide() {
    showingBack = !showingBack;
  }

  function openLightbox() {
    zoomSide = showingBack || isClosed ? 'exterior' : 'interior';
    zoomOpen = true;
  }

  function handlePanelAction(targetSection: string) {
    if (isClosed) {
      foldState = 'abierto';
      return;
    }
    onSelectSection?.(targetSection);
  }
</script>

<section aria-label="Visor interactivo 3D del tríptico" class="relative mx-auto max-w-6xl px-4 sm:px-6">
  <!-- Interactive Control Bar -->
  <div class="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#D4AF37]/20 pb-4">
    <!-- Fold Posture Controls -->
    <div
      class="flex flex-wrap items-center gap-1.5 rounded-lg border border-[#D4AF37]/25 bg-[#0F2342]/90 p-1"
      role="group"
      aria-label="Posición de plegado del tríptico"
    >
      <button
        type="button"
        onclick={() => setFold('cerrado')}
        class="min-h-[40px] cursor-pointer rounded-md px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C158] sm:text-sm {foldState === 'cerrado'
          ? 'bg-[#D4AF37] text-[#0A192F] font-semibold shadow-sm'
          : 'text-[#CBD5E1] hover:text-[#F8FAFC]'}"
      >
        Cerrado
      </button>
      <button
        type="button"
        onclick={() => setFold('semi')}
        class="min-h-[40px] cursor-pointer rounded-md px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C158] sm:text-sm {foldState === 'semi'
          ? 'bg-[#D4AF37] text-[#0A192F] font-semibold shadow-sm'
          : 'text-[#CBD5E1] hover:text-[#F8FAFC]'}"
      >
        Vista 3D en abanico
      </button>
      <button
        type="button"
        onclick={() => setFold('abierto')}
        class="min-h-[40px] cursor-pointer rounded-md px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C158] sm:text-sm {foldState === 'abierto'
          ? 'bg-[#D4AF37] text-[#0A192F] font-semibold shadow-sm'
          : 'text-[#CBD5E1] hover:text-[#F8FAFC]'}"
      >
        Desplegado completo
      </button>
    </div>

    <!-- Front / Back Flip + Zoom Controls -->
    <div class="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onclick={toggleBackSide}
        class="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg border border-[#D4AF37]/50 bg-[#132C50] px-4 py-2 text-xs font-medium text-[#E5C158] whitespace-nowrap transition-all duration-200 hover:border-[#E5C158] hover:bg-[#1B3B68] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C158] sm:text-sm"
      >
        <GoldIcon name="rotate" class="h-4 w-4" />
        <span>
          {#if isClosed}
            {showingBack ? 'Ver portada (Frente)' : 'Ver parte trasera'}
          {:else}
            {showingBack ? 'Ver interior (3 caras)' : 'Ver parte trasera (Exterior)'}
          {/if}
        </span>
      </button>

      <button
        type="button"
        onclick={openLightbox}
        class="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg border border-[#D4AF37]/25 bg-[#0F2342] px-3.5 py-2 text-xs font-medium text-[#CBD5E1] whitespace-nowrap transition-all duration-200 hover:border-[#D4AF37]/60 hover:text-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C158] sm:text-sm"
        aria-label="Ampliar vista del tríptico ilustrado"
      >
        <GoldIcon name="eye" class="h-4 w-4 text-[#D4AF37]" />
        <span class="hidden sm:inline">Ampliar arte</span>
      </button>
    </div>
  </div>

  <!-- 3D Foldable Stage -->
  <div
    class="perspective-1800 relative flex min-h-[300px] items-center justify-center py-6 sm:min-h-[420px] sm:py-10 lg:min-h-[520px]"
    onpointermove={handlePointerMove}
    onpointerleave={handlePointerLeave}
    role="region"
    aria-label="Escenario 3D interactivo del tríptico"
  >
    <!-- Soft architectural floor shadow -->
    <div
      class="pointer-events-none absolute bottom-3 left-1/2 h-10 -translate-x-1/2 rounded-full bg-[#040B16]/80 blur-2xl transition-all duration-700"
      style:width={isClosed ? '34%' : '86%'}
      aria-hidden="true"
    ></div>

    <!-- 3-Panel Hinged Brochure Assembly -->
    <div
      class="preserve-3d relative aspect-[1.414/1] w-full max-w-[920px] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
      style:transform={stageTransform}
    >
      <!-- CENTER PANEL (Fixed Spine at Z = 0px) -->
      <div class="preserve-3d absolute inset-y-0 left-1/3 w-1/3">
        <!-- Interior Center Face (Nuestros 4 Pilares) -->
        <button
          type="button"
          onclick={() => handlePanelAction('pilares')}
          class="backface-hidden group absolute inset-0 cursor-pointer overflow-hidden border-y border-[#D4AF37]/45 bg-[#0F2342] shadow-2xl focus-visible:outline-2 focus-visible:outline-[#E5C158]"
          style:transform="translateZ(0.6px)"
          aria-label="Ir a la sección Nuestros 4 Pilares"
        >
          {#if !imageError}
            <div
              class="h-full w-full bg-cover bg-no-repeat transition-transform duration-500 group-hover:scale-[1.015]"
              style:background-image={`url(${ARTWORK_ASSETS.insideInterior})`}
              style:background-size="300% 100%"
              style:background-position="50% 50%"
            ></div>
          {:else}
            <div class="flex h-full flex-col items-center justify-center p-4 text-center">
              <p class="font-display text-sm text-[#E5C158]">Nuestros 4 Pilares</p>
              <p class="mt-2 text-xs text-[#CBD5E1]">Fe en Acción · Barrio La Cisterna</p>
            </div>
          {/if}
          <span
            class="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A192F]/90 via-[#0A192F]/40 to-transparent px-2 py-2 text-[11px] font-medium text-[#E5C158] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          >
            Leer 4 Pilares →
          </span>
        </button>

        <!-- Exterior Center Face (CONTRAPORTADA: ¡Te Invitamos a Asistir!) -->
        <button
          type="button"
          onclick={() => (isClosed ? setFold('abierto') : handlePanelAction('visitanos'))}
          class="backface-hidden group absolute inset-0 cursor-pointer overflow-hidden border border-[#D4AF37]/50 bg-[#0F2342] shadow-2xl focus-visible:outline-2 focus-visible:outline-[#E5C158] {isClosed
            ? 'rounded-md'
            : ''}"
          style:transform="rotateY(180deg) translateZ(0.6px)"
          aria-label={isClosed
            ? 'Contraportada del tríptico — Tocar para abrir'
            : 'Ir a la sección Te Invitamos a Asistir'}
        >
          {#if !imageError}
            <div
              class="h-full w-full bg-cover bg-no-repeat transition-transform duration-500 group-hover:scale-[1.015]"
              style:background-image={`url(${ARTWORK_ASSETS.frontExterior})`}
              style:background-size="300% 100%"
              style:background-position="50% 50%"
            ></div>
          {:else}
            <div class="flex h-full flex-col items-center justify-center p-4 text-center">
              <p class="font-display text-sm text-[#E5C158]">¡Te Invitamos a Asistir!</p>
              <p class="mt-2 text-xs text-[#CBD5E1]">Domingos 10:00 hrs · Fernández Albano 095</p>
            </div>
          {/if}
          {#if isClosed && showingBack}
            <span
              class="pointer-events-none absolute inset-x-3 bottom-3 rounded-md border border-[#E5C158]/60 bg-[#0A192F]/90 px-3 py-1.5 text-center text-xs font-semibold text-[#E5C158] shadow-lg backdrop-blur-sm transition-transform duration-200 group-hover:scale-[1.03]"
            >
              Tocar para desplegar
            </span>
          {:else}
            <span
              class="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A192F]/90 via-[#0A192F]/40 to-transparent px-2 py-2 text-[11px] font-medium text-[#E5C158] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
            >
              Ver horarios y mapa →
            </span>
          {/if}
        </button>
      </div>

      <!-- RIGHT WING (Hinged on LEFT edge; tucks into Middle Layer Z = +5px when closed) -->
      <div
        class="preserve-3d absolute inset-y-0 right-0 w-1/3 origin-left transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] {isClosed
          ? 'pointer-events-none'
          : ''}"
        style:transform={`translateZ(${rightWingZ}px) rotateY(${rightWingAngle}deg)`}
        style:transition-delay={rightWingDelay}
      >
        <!-- Interior Right Face (Ministración y Templo) -->
        <button
          type="button"
          onclick={() => handlePanelAction('ministracion')}
          class="backface-hidden group absolute inset-0 cursor-pointer overflow-hidden rounded-r-md border border-[#D4AF37]/45 bg-[#0F2342] shadow-2xl focus-visible:outline-2 focus-visible:outline-[#E5C158]"
          style:transform="translateZ(0.6px)"
          aria-label="Ir a la sección Ministración y Templo"
        >
          {#if !imageError}
            <div
              class="h-full w-full bg-cover bg-no-repeat transition-transform duration-500 group-hover:scale-[1.015]"
              style:background-image={`url(${ARTWORK_ASSETS.insideInterior})`}
              style:background-size="300% 100%"
              style:background-position="100% 50%"
            ></div>
          {:else}
            <div class="flex h-full flex-col items-center justify-center p-4 text-center">
              <p class="font-display text-sm text-[#E5C158]">Ministración y Templo</p>
            </div>
          {/if}
          <div class="crease-shadow-left pointer-events-none absolute inset-0" aria-hidden="true"></div>
          <span
            class="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A192F]/90 via-[#0A192F]/40 to-transparent px-2 py-2 text-[11px] font-medium text-[#E5C158] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          >
            Leer Ministración →
          </span>
        </button>

        <!-- Exterior Left Face (Preguntas Frecuentes — tucked inside when closed!) -->
        <button
          type="button"
          onclick={() => handlePanelAction('preguntas')}
          class="backface-hidden group absolute inset-0 cursor-pointer overflow-hidden rounded-l-md border border-[#D4AF37]/45 bg-[#0F2342] shadow-2xl focus-visible:outline-2 focus-visible:outline-[#E5C158]"
          style:transform="rotateY(180deg) translateZ(0.6px)"
          aria-label="Ir al mazo interactivo Preguntas sin Filtro"
        >
          {#if !imageError}
            <div
              class="h-full w-full bg-cover bg-no-repeat transition-transform duration-500 group-hover:scale-[1.015]"
              style:background-image={`url(${ARTWORK_ASSETS.frontExterior})`}
              style:background-size="300% 100%"
              style:background-position="0% 50%"
            ></div>
          {:else}
            <div class="flex h-full flex-col items-center justify-center p-4 text-center">
              <p class="font-display text-sm text-[#E5C158]">Preguntas Frecuentes</p>
            </div>
          {/if}
          <div class="crease-shadow-right pointer-events-none absolute inset-0" aria-hidden="true"></div>
          <span
            class="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A192F]/90 via-[#0A192F]/40 to-transparent px-2 py-2 text-[11px] font-medium text-[#E5C158] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          >
            Abrir Preguntas sin Filtro →
          </span>
        </button>
      </div>

      <!-- LEFT WING (Hinged on RIGHT edge; sits cleanly on TOP Layer Z = +10px when closed) -->
      <div
        class="preserve-3d absolute inset-y-0 left-0 w-1/3 origin-right transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] {isClosed &&
        showingBack
          ? 'pointer-events-none'
          : ''}"
        style:transform={`translateZ(${leftWingZ}px) rotateY(${leftWingAngle}deg)`}
        style:transition-delay={leftWingDelay}
      >
        <!-- Interior Left Face (¿Qué es un Quórum?) -->
        <button
          type="button"
          onclick={() => handlePanelAction('que-es')}
          class="backface-hidden group absolute inset-0 cursor-pointer overflow-hidden rounded-l-md border border-[#D4AF37]/45 bg-[#0F2342] shadow-2xl focus-visible:outline-2 focus-visible:outline-[#E5C158]"
          style:transform="translateZ(0.6px)"
          aria-label="Ir a la sección Qué es un Quórum"
        >
          {#if !imageError}
            <div
              class="h-full w-full bg-cover bg-no-repeat transition-transform duration-500 group-hover:scale-[1.015]"
              style:background-image={`url(${ARTWORK_ASSETS.insideInterior})`}
              style:background-size="300% 100%"
              style:background-position="0% 50%"
            ></div>
          {:else}
            <div class="flex h-full flex-col items-center justify-center p-4 text-center">
              <p class="font-display text-sm text-[#E5C158]">¿Qué es un Quórum?</p>
            </div>
          {/if}
          <div class="crease-shadow-right pointer-events-none absolute inset-0" aria-hidden="true"></div>
          <span
            class="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A192F]/90 via-[#0A192F]/40 to-transparent px-2 py-2 text-[11px] font-medium text-[#E5C158] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          >
            Leer Qué es el Quórum →
          </span>
        </button>

        <!-- Exterior Right Face = PORTADA PRINCIPAL (Puertas Abiertas / Capilla) -->
        <button
          type="button"
          onclick={() => (isClosed ? setFold('abierto') : handlePanelAction('que-es'))}
          class="backface-hidden group absolute inset-0 cursor-pointer overflow-hidden border border-[#D4AF37]/55 bg-[#0F2342] shadow-2xl focus-visible:outline-2 focus-visible:outline-[#E5C158] {isClosed
            ? 'rounded-md'
            : 'rounded-r-md'}"
          style:transform="rotateY(180deg) translateZ(0.6px)"
          aria-label={isClosed ? 'Abrir el tríptico digital' : 'Portada Puertas Abiertas'}
        >
          {#if !imageError}
            <div
              class="h-full w-full bg-cover bg-no-repeat transition-transform duration-500 group-hover:scale-[1.015]"
              style:background-image={`url(${ARTWORK_ASSETS.frontExterior})`}
              style:background-size="300% 100%"
              style:background-position="100% 50%"
            ></div>
          {:else}
            <div class="flex h-full flex-col items-center justify-center p-4 text-center">
              <p class="font-display text-sm text-[#E5C158]">Quórum de Élderes</p>
              <p class="mt-2 text-xs text-[#CBD5E1]">Puertas Abiertas · Barrio La Cisterna</p>
            </div>
          {/if}
          {#if !isClosed}
            <div class="crease-shadow-left pointer-events-none absolute inset-0" aria-hidden="true"></div>
          {/if}
          {#if isClosed && !showingBack}
            <span
              class="pointer-events-none absolute inset-x-3 bottom-3 rounded-md border border-[#E5C158]/60 bg-[#0A192F]/90 px-3 py-1.5 text-center text-xs font-semibold text-[#E5C158] shadow-lg backdrop-blur-sm transition-transform duration-200 group-hover:scale-[1.03]"
            >
              Tocar para abrir tríptico
            </span>
          {/if}
        </button>
      </div>
    </div>

    <!-- Preload/error detector for artwork resilience -->
    <img
      src={ARTWORK_ASSETS.insideInterior}
      alt=""
      aria-hidden="true"
      referrerpolicy="no-referrer"
      class="hidden"
      onerror={() => (imageError = true)}
    />
  </div>

  <!-- Quiet editorial caption -->
  <div class="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[#CBD5E1]/80">
    <p>
      {#if isClosed && !showingBack}
        Portada del tríptico plegado · Toca la portada para abrirlo o usa «Ver parte trasera» para girar la contraportada.
      {:else if isClosed && showingBack}
        Parte trasera (Contraportada) del tríptico plegado · Gira nuevamente para volver a la portada o toca para desplegar.
      {:else if !showingBack}
        Interior del tríptico · Toca cualquier cara para ir directamente a su lectura interactiva.
      {:else}
        Parte trasera / Exterior del tríptico (Preguntas Frecuentes, Invitación y Portada) · Toca una cara para explorar.
      {/if}
    </p>
    <span class="font-medium text-[#E5C158]/90">
      {#if isClosed}
        {showingBack ? 'Contraportada (Trasera)' : 'Portada (Frente)'}
      {:else}
        {showingBack ? 'Exterior / Parte trasera' : 'Caras 1, 2 y 3 (Interior)'}
      {/if}
    </span>
  </div>
</section>

<!-- High-resolution Lightbox Modal for inspecting the physical artwork -->
{#if zoomOpen}
  <div
    class="fixed inset-0 z-50 flex items-center justify-center bg-[#040B16]/90 p-4 backdrop-blur-md"
    role="dialog"
    aria-modal="true"
    aria-label="Vista ampliada del arte original del tríptico"
  >
    <div class="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-[#D4AF37]/45 bg-[#0F2342] shadow-2xl">
      <div class="flex flex-wrap items-center justify-between gap-3 border-b border-[#D4AF37]/25 px-4 py-3 sm:px-6">
        <div class="flex items-center gap-2">
          <button
            type="button"
            onclick={() => (zoomSide = 'exterior')}
            class="min-h-[40px] cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors sm:text-sm {zoomSide === 'exterior'
              ? 'bg-[#D4AF37] text-[#0A192F] font-semibold'
              : 'text-[#CBD5E1] hover:text-[#F8FAFC]'}"
          >
            Frente / Parte trasera (Exterior)
          </button>
          <button
            type="button"
            onclick={() => (zoomSide = 'interior')}
            class="min-h-[40px] cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors sm:text-sm {zoomSide === 'interior'
              ? 'bg-[#D4AF37] text-[#0A192F] font-semibold'
              : 'text-[#CBD5E1] hover:text-[#F8FAFC]'}"
          >
            Interior (3 Caras)
          </button>
        </div>

        <button
          type="button"
          onclick={() => (zoomOpen = false)}
          class="min-h-[40px] cursor-pointer rounded-md border border-[#D4AF37]/40 px-4 py-1.5 text-xs font-medium text-[#F8FAFC] transition-colors hover:bg-[#1B3B68] sm:text-sm"
        >
          Cerrar
        </button>
      </div>

      <div class="overflow-auto p-3 sm:p-5">
        <img
          src={zoomSide === 'exterior' ? ARTWORK_ASSETS.frontExterior : ARTWORK_ASSETS.insideInterior}
          alt={zoomSide === 'exterior'
            ? 'Exterior del tríptico Quórum de Élderes Barrio La Cisterna'
            : 'Interior del tríptico Quórum de Élderes Barrio La Cisterna'}
          referrerpolicy="no-referrer"
          class="mx-auto max-h-[75vh] w-auto rounded-lg border border-[#D4AF37]/30 object-contain shadow-xl"
        />
      </div>
    </div>
  </div>
{/if}
