<script lang="ts">
  import { MAPS_URL } from '../data/tripticoData';
  import { downloadSundayCalendarEvent, shareDigitalTriptych } from '../utils/actions';
  import DigitalBusinessCard from './DigitalBusinessCard.svelte';
  import FiligreeFrame from './FiligreeFrame.svelte';
  import GoldIcon from './GoldIcon.svelte';

  interface Props {
    onNotify?: (message: string) => void;
  }

  let { onNotify }: Props = $props();

  let sharing = $state(false);

  function handleSchedule() {
    downloadSundayCalendarEvent();
    onNotify?.('Evento dominical (.ics) descargado. Ábrelo para guardarlo en tu calendario.');
  }

  async function handleShare() {
    if (sharing) return;
    sharing = true;
    try {
      const outcome = await shareDigitalTriptych();
      if (outcome === 'shared') {
        onNotify?.('Tríptico compartido con éxito.');
      } else if (outcome === 'copied') {
        onNotify?.('Enlace del tríptico copiado al portapapeles.');
      }
    } finally {
      sharing = false;
    }
  }
</script>

<section id="visitanos" class="scroll-mt-24 mx-auto w-full max-w-6xl overflow-x-clip px-4 sm:px-6">
  <div class="mb-8">
    <p class="text-xs font-medium tracking-[0.2em] text-[#E5C158]/90 uppercase">
      Reverso del Tríptico · Barrio La Cisterna
    </p>
    <h2 class="mt-1 font-display text-3xl font-semibold tracking-wide text-[#E5C158] sm:text-4xl">
      ¡Te Invitamos a Asistir!
    </h2>
    <p class="mt-2 font-display text-lg text-[#F8FAFC] sm:text-xl">
      Ven a adorar a Jesucristo con nosotros este domingo
    </p>
  </div>

  <div class="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
    <!-- Left Column: Invitation & Sunday Meetings Box -->
    <FiligreeFrame class="flex w-full min-w-0 flex-col justify-between p-5 sm:p-9 lg:col-span-7">
      <div class="min-w-0">
        <p class="max-w-prose text-base leading-relaxed text-[#CBD5E1] sm:text-[17px] sm:leading-8">
          Te invitamos cordialmente a acompañarnos cada domingo para renovar tu fe, encontrar paz en Cristo y compartir en comunidad. No importa quién seas ni de dónde vengas, aquí siempre hay un lugar para ti y tu familia.
        </p>

        <!-- Reuniones Dominicales Structured Box -->
        <div class="mt-7 rounded-xl border border-[#D4AF37]/45 bg-[#0A192F]/75 p-4 sm:p-6">
          <p class="font-display text-sm font-semibold tracking-[0.14em] text-[#E5C158] uppercase">
            Reuniones Dominicales
          </p>

          <dl class="mt-4 space-y-3.5 text-sm sm:text-base">
            <div class="flex items-start gap-3">
              <div class="mt-0.5 shrink-0 text-[#E5C158]">
                <GoldIcon name="calendar" class="h-5 w-5" />
              </div>
              <div class="min-w-0">
                <dt class="text-xs font-medium tracking-wide text-[#CBD5E1]/75 uppercase">Horario</dt>
                <dd class="mt-0.5 font-medium text-[#F8FAFC]">
                  Todos los domingos • 10:00 hrs (Reunión Sacramental y Clases)
                </dd>
              </div>
            </div>

            <div class="flex items-start gap-3 border-t border-[#D4AF37]/15 pt-3.5">
              <div class="mt-0.5 shrink-0 text-[#E5C158]">
                <GoldIcon name="mapPin" class="h-5 w-5" />
              </div>
              <div class="min-w-0">
                <dt class="text-xs font-medium tracking-wide text-[#CBD5E1]/75 uppercase">Lugar</dt>
                <dd class="mt-0.5 font-medium text-[#F8FAFC]">
                  Capilla Barrio La Cisterna — Fernández Albano 095, La Cisterna
                </dd>
              </div>
            </div>
          </dl>

          <p class="mt-4 border-t border-[#D4AF37]/20 pt-3.5 text-center text-xs font-medium text-[#E5C158]/95 sm:text-sm">
            ¡Todos son bienvenidos! • Entrada libre y gratuita • Ven tal como eres
          </p>
        </div>
      </div>

      <!-- Interactive Action Buttons -->
      <div class="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <a
          href={MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-4 py-3 text-center text-sm font-semibold text-[#0A192F] shadow-[0_10px_28px_rgba(212,175,55,0.28)] transition-all duration-200 hover:bg-[#E5C158] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3D98B] sm:w-auto sm:flex-1 sm:px-5 sm:whitespace-nowrap"
        >
          <GoldIcon name="mapPin" class="h-4 w-4 shrink-0" />
          <span>Cómo llegar (Google Maps)</span>
        </a>

        <button
          type="button"
          onclick={handleSchedule}
          class="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/50 bg-[#132C50] px-4 py-3 text-center text-sm font-medium text-[#F8FAFC] transition-all duration-200 hover:border-[#E5C158] hover:bg-[#1B3B68] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-[#E5C158] sm:w-auto sm:flex-1 sm:px-5 sm:whitespace-nowrap"
        >
          <GoldIcon name="calendar" class="h-4 w-4 shrink-0 text-[#E5C158]" />
          <span>Agendar reunión dominical</span>
        </button>

        <button
          type="button"
          onclick={handleShare}
          disabled={sharing}
          class="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/30 bg-[#0F2342] px-4 py-3 text-center text-sm font-medium text-[#CBD5E1] transition-all duration-200 hover:border-[#D4AF37]/65 hover:text-[#F8FAFC] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-[#E5C158] sm:px-5 sm:whitespace-nowrap"
        >
          <GoldIcon name="share" class="h-4 w-4 shrink-0 text-[#E5C158]" />
          <span>Compartir este tríptico</span>
        </button>
      </div>
    </FiligreeFrame>

    <!-- Right Column: Integrated 3D Digital Business Card -->
    <div class="flex w-full min-w-0 flex-col justify-center lg:col-span-5">
      <DigitalBusinessCard {onNotify} />
    </div>
  </div>
</section>
