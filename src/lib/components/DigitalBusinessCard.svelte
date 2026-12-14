<script lang="ts">
  import { STAND_CONVERSATION_TOPICS } from '../data/tripticoData';
  import { downloadQuorumVCard } from '../utils/actions';
  import FiligreeFrame from './FiligreeFrame.svelte';
  import GoldIcon from './GoldIcon.svelte';

  interface Props {
    onNotify?: (message: string) => void;
  }

  let { onNotify }: Props = $props();

  let flipped = $state(false);
  let tiltX = $state(0);
  let tiltY = $state(0);

  function handlePointerMove(event: PointerEvent) {
    if (event.pointerType === 'touch') return;
    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    tiltY = Math.max(-9, Math.min(9, x * 16));
    tiltX = Math.max(-6, Math.min(6, -y * 10));
  }

  function handlePointerLeave() {
    tiltX = 0;
    tiltY = 0;
  }

  function handleSaveVCard() {
    downloadQuorumVCard();
    onNotify?.('Tarjeta de contacto (.vcf) guardada en tu dispositivo.');
  }

  async function handleCopyAddress() {
    const address = 'Capilla Barrio La Cisterna — Fernández Albano 095, La Cisterna, Chile';
    try {
      await navigator.clipboard.writeText(address);
      onNotify?.('Dirección copiada al portapapeles.');
    } catch {
      onNotify?.('Fernández Albano 095, La Cisterna.');
    }
  }
</script>

<div class="flex w-full min-w-0 flex-col">
  <div class="mb-4 flex items-center justify-between gap-3">
    <div class="min-w-0">
      <p class="text-xs font-medium tracking-[0.18em] text-[#E5C158]/90 uppercase">
        Tarjeta de Presentación Digital
      </p>
      <h3 class="mt-1 font-display text-xl font-semibold text-[#F8FAFC] sm:text-2xl">
        Lleva nuestro contacto contigo
      </h3>
    </div>
    <span class="shrink-0 text-xs text-[#CBD5E1]/80">
      {flipped ? 'Reverso' : 'Anverso'}
    </span>
  </div>

  <!-- Interactive 3D Business Card -->
  <div
    class="perspective-1400 w-full max-w-full"
    role="region"
    aria-label="Tarjeta de presentación digital interactiva"
    onpointermove={handlePointerMove}
    onpointerleave={handlePointerLeave}
  >
    <button
      type="button"
      onclick={() => (flipped = !flipped)}
      aria-pressed={flipped}
      aria-label={flipped
        ? 'Voltear tarjeta de presentación al frente'
        : 'Voltear tarjeta de presentación al reverso'}
      class="preserve-3d relative block h-[256px] w-full cursor-pointer text-left transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5C158] sm:h-auto sm:aspect-[1.68/1] sm:min-h-[250px]"
      style:transform={`rotateX(${tiltX}deg) rotateY(${(flipped ? 180 : 0) + tiltY}deg)`}
    >
      <!-- CARD FRONT -->
      <div class="backface-hidden absolute inset-0">
        <FiligreeFrame
          class="gold-shimmer-surface flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#132C50] via-[#0F2342] to-[#081529] p-5 sm:p-7"
        >
          <div class="flex items-start justify-between gap-3 sm:gap-4">
            <div class="min-w-0">
              <p class="text-[10px] font-semibold tracking-[0.2em] text-[#E5C158]/85 uppercase">
                Barrio La Cisterna
              </p>
              <h4 class="mt-1.5 font-display text-lg font-bold tracking-wide text-[#E5C158] sm:text-2xl">
                QUÓRUM DE ÉLDERES
              </h4>
              <p class="mt-1 text-xs font-medium text-[#CBD5E1] sm:text-sm">
                Fe en Acción, Hermandad y Servicio
              </p>
            </div>
            <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#D4AF37]/40 bg-[#0A192F]/80 text-[#E5C158] sm:h-10 sm:w-10">
              <GoldIcon name="temple" class="h-5 w-5" />
            </div>
          </div>

          <div class="my-auto h-px w-full bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent" aria-hidden="true"></div>

          <div class="flex flex-wrap items-end justify-between gap-2 text-xs text-[#CBD5E1] sm:gap-3">
            <div class="min-w-0 space-y-1">
              <p class="font-medium text-[#F8FAFC]">Capilla Barrio La Cisterna</p>
              <p>Fernández Albano 095, La Cisterna</p>
              <p class="text-[#E5C158]/95">Domingos · 10:00 hrs</p>
            </div>
            <span class="shrink-0 text-[11px] font-medium text-[#E5C158]/80">
              Tocar para voltear ↻
            </span>
          </div>
        </FiligreeFrame>
      </div>

      <!-- CARD BACK -->
      <div class="backface-hidden rotate-y-180 absolute inset-0">
        <FiligreeFrame
          class="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#0F2342] via-[#132C50] to-[#0A192F] p-4 sm:p-7"
        >
          <div class="flex items-center justify-between gap-2 border-b border-[#D4AF37]/20 pb-2">
            <p class="min-w-0 font-display text-xs font-semibold text-[#E5C158] sm:text-base">
              ¡Conversa con nosotros hoy!
            </p>
            <span class="shrink-0 text-[11px] text-[#CBD5E1]/75">Volver ↻</span>
          </div>

          <div class="my-auto grid grid-cols-2 gap-x-3 gap-y-2.5 py-2 sm:gap-x-4 sm:gap-y-3">
            {#each STAND_CONVERSATION_TOPICS as topic (topic.title)}
              <div class="flex min-w-0 items-start gap-2 sm:gap-2.5">
                <div class="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#D4AF37]/30 bg-[#0A192F]/80 text-[#E5C158]">
                  <GoldIcon name={topic.icon} class="h-3.5 w-3.5" />
                </div>
                <div class="min-w-0">
                  <p class="text-xs font-semibold text-[#F8FAFC] leading-tight">{topic.title}</p>
                  <p class="mt-0.5 hidden text-[11px] leading-snug text-[#CBD5E1]/85 sm:block">
                    {topic.detail}
                  </p>
                </div>
              </div>
            {/each}
          </div>

          <p class="border-t border-[#D4AF37]/20 pt-2 text-center text-[10px] tracking-[0.12em] text-[#CBD5E1]/80 uppercase">
            La Iglesia de Jesucristo de los Santos de los Últimos Días
          </p>
        </FiligreeFrame>
      </div>
    </button>
  </div>

  <!-- Business Card Quick Actions -->
  <div class="mt-4 flex flex-wrap items-center gap-2.5">
    <button
      type="button"
      onclick={handleSaveVCard}
      class="inline-flex min-h-[44px] min-w-0 flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/45 bg-[#132C50] px-3.5 py-2 text-center text-xs font-medium text-[#E5C158] transition-colors hover:border-[#E5C158] hover:bg-[#1B3B68] focus-visible:outline-2 focus-visible:outline-[#E5C158] sm:px-4 sm:text-sm sm:whitespace-nowrap"
    >
      <GoldIcon name="contact" class="h-4 w-4 shrink-0" />
      <span>Guardar (.vcf)</span>
    </button>

    <button
      type="button"
      onclick={handleCopyAddress}
      class="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/25 bg-[#0F2342] px-3.5 py-2 text-xs font-medium text-[#CBD5E1] transition-colors hover:border-[#D4AF37]/60 hover:text-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-[#E5C158] sm:px-4 sm:text-sm sm:whitespace-nowrap"
    >
      <GoldIcon name="mapPin" class="h-4 w-4 shrink-0 text-[#D4AF37]" />
      <span>Copiar dirección</span>
    </button>

    <button
      type="button"
      onclick={() => (flipped = !flipped)}
      class="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#D4AF37]/25 bg-[#0F2342] px-3.5 py-2 text-xs font-medium text-[#CBD5E1] transition-colors hover:border-[#D4AF37]/60 hover:text-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-[#E5C158] sm:text-sm sm:whitespace-nowrap"
    >
      <GoldIcon name="rotate" class="h-4 w-4 shrink-0 text-[#D4AF37]" />
      <span>Voltear</span>
    </button>
  </div>
</div>
