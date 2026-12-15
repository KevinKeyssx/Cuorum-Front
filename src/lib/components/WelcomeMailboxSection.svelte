<script lang="ts">
  import FiligreeFrame from './FiligreeFrame.svelte';
  import GoldIcon, { type IconName } from './GoldIcon.svelte';

  interface Props {
    onNotify?: ( message: string ) => void;
  }

  interface MailboxOption {
    id		: string;
    label	: string;
    icon	: IconName;
  }

  interface Web3FormsResponse {
    success	: boolean;
    message?: string;
  }

  const WEB3FORMS_ENDPOINT: string = 'https://api.web3forms.com/submit';
  const ACCESS_KEY: string = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ?? '';

  const SERVICE_OPTIONS: MailboxOption[] = [
    {
      id	: 'visita',
      label	: 'Una visita amistosa en tu hogar',
      icon	: 'homeVisit',
    },
    {
      id	: 'bendicion',
      label	: 'Una bendición de consuelo o salud',
      icon	: 'blessing',
    },
    {
      id	: 'tareas',
      label	: 'Apoyo con tareas prácticas',
      icon	: 'hands',
    },
    {
      id	: 'evangelio',
      label	: 'Conocer más del Evangelio',
      icon	: 'scriptures',
    },
  ];

  let { onNotify }: Props = $props();

  let selectedOptionIds = $state<string[]>( [] );
  let nombre = $state<string>( '' );
  let telefono = $state<number | null>( null );
  let direccion = $state<string>( '' );
  let comentarios = $state<string>( '' );
  let botcheck = $state<string>( '' );
  let submitting = $state<boolean>( false );
  let submitted = $state<boolean>( false );
  let errorMessage = $state<string | null>( null );

  function toggleOption( optionId: string ): void {
    if ( selectedOptionIds.includes( optionId ) ) {
      selectedOptionIds = selectedOptionIds.filter( ( id: string ): boolean => id !== optionId );
    } else {
      selectedOptionIds = [ ...selectedOptionIds, optionId ];
    }
    if ( errorMessage ) {
      errorMessage = null;
    }
  }

  function resetForm(): void {
    selectedOptionIds = [];
    nombre = '';
    telefono = null;
    direccion = '';
    comentarios = '';
    botcheck = '';
    submitted = false;
    errorMessage = null;
  }

  function getSelectedLabels(): string[] {
    return SERVICE_OPTIONS
      .filter( ( option: MailboxOption ): boolean => selectedOptionIds.includes( option.id ) )
      .map( ( option: MailboxOption ): string => option.label );
  }

  async function handleSubmit( event: SubmitEvent ): Promise<void> {
    event.preventDefault();
    if ( submitting ) return;

    errorMessage = null;

    if ( botcheck.trim().length > 0 ) {
      submitted = true;
      return;
    }

    const selectedLabels: string[] = getSelectedLabels();
    const cleanName: string = nombre.trim();
    const cleanPhoneDigits: string = telefono !== null ? String( telefono ).replace( /\D/g, '' ) : '';
    const cleanAddress: string = direccion.trim();
    const cleanComments: string = comentarios.trim();

    if ( selectedLabels.length === 0 ) {
      errorMessage = 'Por favor marca al menos una opción para saber cómo podemos ayudarte.';
      return;
    }

    if ( cleanName.length < 2 ) {
      errorMessage = 'Por favor ingresa tu nombre.';
      return;
    }

    if ( cleanPhoneDigits.length < 8 || cleanPhoneDigits.length > 9 ) {
      errorMessage = 'Por favor ingresa un número válido después de +56 (ej: 912345678).';
      return;
    }

    if ( !ACCESS_KEY ) {
      errorMessage =
        'Falta configurar VITE_WEB3FORMS_ACCESS_KEY en las variables de entorno (.env o Vercel) para habilitar el envío.';
      return;
    }

    submitting = true;

    try {
      const payload: Record<string, string | boolean> = {
        access_key				: ACCESS_KEY,
        subject					: `Buzón de Bienvenida y Servicio — ${cleanName}`,
        from_name				: 'Tríptico Digital · Quórum de Élderes',
        botcheck				: false,
        'Opciones marcadas'		: selectedLabels.join( ' | ' ),
        Nombre					: cleanName,
        'Teléfono / WhatsApp'	: `+56 ${cleanPhoneDigits}`,
        Dirección				: cleanAddress || 'No indicada',
        Comentarios				: cleanComments || 'Sin comentarios adicionales',
      };

      const response: Response = await fetch( WEB3FORMS_ENDPOINT, {
        method	: 'POST',
        headers	: {
          'Content-Type'	: 'application/json',
          Accept			: 'application/json',
        },
        body	: JSON.stringify( payload ),
      } );

      const data: Web3FormsResponse = ( await response.json() ) as Web3FormsResponse;

      if ( response.ok && data.success ) {
        submitted = true;
        onNotify?.( 'Tu mensaje fue enviado de forma confidencial. ¡Gracias por escribirnos!' );
      } else {
        errorMessage = data.message || 'No pudimos enviar tu mensaje en este momento. Intenta nuevamente.';
      }
    } catch {
      errorMessage = 'Ocurrió un problema de conexión. Verifica tu internet e intenta nuevamente.';
    } finally {
      submitting = false;
    }
  }
</script>

<section id="buzon" class="scroll-mt-24 mx-auto w-full max-w-6xl overflow-x-clip px-4 sm:px-6">
  <div class="mx-auto max-w-3xl">
    <!-- Section Heading -->
    <div class="mb-8 text-center">
      <p class="inline-flex items-center justify-center gap-2 text-xs font-medium tracking-[0.2em] text-[#E5C158]/90 uppercase">
        <GoldIcon name="mail" class="h-3.5 w-3.5 shrink-0" />
        <span>Quórum de Élderes · Barrio La Cisterna</span>
      </p>
      <h2 class="mt-1.5 font-display text-3xl font-semibold tracking-wide text-[#E5C158] sm:text-4xl">
        Buzón de Bienvenida y Servicio
      </h2>
      <p class="mt-2 font-display text-lg text-[#F8FAFC] sm:text-xl">
        ¿En qué podemos ayudarte hoy?
      </p>
    </div>

    <FiligreeFrame class="w-full min-w-0 p-5 sm:p-9">
      {#if submitted}
        <!-- SUCCESS STATE -->
        <div class="py-6 text-center" role="status" aria-live="polite">
          <div class="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-400/50 bg-emerald-500/15 text-emerald-300 shadow-[0_0_28px_rgba(16,185,129,0.2)]">
            <GoldIcon name="check" class="h-8 w-8" />
          </div>

          <h3 class="mt-4 font-display text-2xl font-semibold text-[#E5C158] sm:text-3xl">
            ¡Mensaje recibido!
          </h3>
          <p class="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
            Gracias, <span class="font-semibold text-[#F8FAFC]">{nombre.trim()}</span>. Hemos recibido tu solicitud de manera confidencial y un hermano del Quórum de Élderes se pondrá en contacto contigo muy pronto.
          </p>

          <div class="mt-6">
            <button
              type="button"
              onclick={resetForm}
              class="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/50 bg-[#132C50] px-5 py-2.5 text-sm font-medium text-[#F8FAFC] transition-all duration-200 hover:border-[#E5C158] hover:bg-[#1B3B68] focus-visible:outline-2 focus-visible:outline-[#E5C158]"
            >
              <GoldIcon name="rotate" class="h-4 w-4 shrink-0 text-[#E5C158]" />
              <span>Enviar otra solicitud</span>
            </button>
          </div>
        </div>
      {:else}
        <form onsubmit={handleSubmit} novalidate class="space-y-6">
          <!-- Anti-spam honeypot field (hidden from real users) -->
          <div class="hidden" aria-hidden="true">
            <label for="buzon-botcheck">No completar este campo</label>
            <input
              id="buzon-botcheck"
              type="text"
              name="botcheck"
              tabindex="-1"
              autocomplete="off"
              bind:value={botcheck}
            />
          </div>

          <!-- Checkboxes Group -->
          <fieldset class="min-w-0">
            <legend class="mb-3 text-sm font-semibold tracking-wide text-[#F8FAFC] sm:text-base">
              Marca una o más opciones: <span class="text-[#E5C158]">*</span>
            </legend>

            <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
              {#each SERVICE_OPTIONS as option (option.id)}
                {@const isChecked = selectedOptionIds.includes( option.id )}
                <label
                  class="flex min-h-[54px] cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-3 transition-all duration-200 {isChecked
                    ? 'border-[#E5C158] bg-[#D4AF37]/15 text-[#F8FAFC] shadow-[0_0_20px_rgba(212,175,55,0.14)]'
                    : 'border-[#D4AF37]/25 bg-[#0A192F]/70 text-[#CBD5E1] hover:border-[#D4AF37]/55 hover:text-[#F8FAFC]'}"
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onchange={() => toggleOption( option.id )}
                    class="sr-only"
                  />
                  <span
                    class="flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors {isChecked
                      ? 'border-[#E5C158] bg-[#D4AF37] text-[#0A192F]'
                      : 'border-[#D4AF37]/50 bg-[#0F2342]'}"
                    aria-hidden="true"
                  >
                    {#if isChecked}
                      <GoldIcon name="check" class="h-3.5 w-3.5" />
                    {/if}
                  </span>
                  <GoldIcon name={option.icon} class="h-4 w-4 shrink-0 text-[#E5C158]" />
                  <span class="min-w-0 text-xs font-medium leading-snug sm:text-sm">
                    {option.label}
                  </span>
                </label>
              {/each}
            </div>
          </fieldset>

          <!-- Divider -->
          <div class="h-px w-full bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" aria-hidden="true"></div>

          <!-- Personal Details -->
          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div class="min-w-0">
              <label for="buzon-nombre" class="mb-1.5 block text-xs font-semibold tracking-wider text-[#E5C158]/95 uppercase">
                Nombre <span class="text-[#F3D98B]">*</span>
              </label>
              <input
                id="buzon-nombre"
                type="text"
                required
                autocomplete="name"
                placeholder="Tu nombre y apellido"
                bind:value={nombre}
                class="min-h-[46px] w-full rounded-lg border border-[#D4AF37]/30 bg-[#0A192F]/85 px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#CBD5E1]/45 transition-colors focus:border-[#E5C158] focus:outline-none"
              />
            </div>

            <div class="min-w-0">
              <label for="buzon-telefono" class="mb-1.5 block text-xs font-semibold tracking-wider text-[#E5C158]/95 uppercase">
                Teléfono / WhatsApp <span class="text-[#F3D98B]">*</span>
              </label>
              <div class="flex min-h-[46px] w-full overflow-hidden rounded-lg border border-[#D4AF37]/30 bg-[#0A192F]/85 transition-colors focus-within:border-[#E5C158]">
                <span
                  class="inline-flex shrink-0 items-center border-r border-[#D4AF37]/25 bg-[#132C50]/80 px-3 text-sm font-semibold text-[#E5C158] select-none"
                  aria-hidden="true"
                >
                  +56
                </span>
                <input
                  id="buzon-telefono"
                  type="number"
                  inputmode="numeric"
                  required
                  autocomplete="tel-national"
                  placeholder="912345678"
                  bind:value={telefono}
                  class="w-full min-w-0 bg-transparent px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#CBD5E1]/45 [appearance:textfield] focus:outline-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                />
              </div>
            </div>
          </div>

          <div class="min-w-0">
            <label for="buzon-direccion" class="mb-1.5 block text-xs font-semibold tracking-wider text-[#E5C158]/95 uppercase">
              Dirección <span class="font-normal text-[#CBD5E1]/65 normal-case">(opcional)</span>
            </label>
            <input
              id="buzon-direccion"
              type="text"
              autocomplete="street-address"
              placeholder="Ej: Calle, número y comuna (si deseas una visita)"
              bind:value={direccion}
              class="min-h-[46px] w-full rounded-lg border border-[#D4AF37]/30 bg-[#0A192F]/85 px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#CBD5E1]/45 transition-colors focus:border-[#E5C158] focus:outline-none"
            />
          </div>

          <div class="min-w-0">
            <label for="buzon-comentarios" class="mb-1.5 block text-xs font-semibold tracking-wider text-[#E5C158]/95 uppercase">
              Comentarios <span class="font-normal text-[#CBD5E1]/65 normal-case">(opcional)</span>
            </label>
            <textarea
              id="buzon-comentarios"
              rows="3"
              placeholder="Cuéntanos brevemente en qué podemos apoyarte o el horario en que prefieres que te contactemos..."
              bind:value={comentarios}
              class="w-full resize-y rounded-lg border border-[#D4AF37]/30 bg-[#0A192F]/85 px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#CBD5E1]/45 transition-colors focus:border-[#E5C158] focus:outline-none"
            ></textarea>
          </div>

          <!-- Inline Validation / Error Banner -->
          {#if errorMessage}
            <div
              role="alert"
              class="flex items-start gap-2.5 rounded-lg border border-rose-400/45 bg-rose-950/35 px-3.5 py-3 text-xs text-rose-200 sm:text-sm"
            >
              <GoldIcon name="x" class="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
              <span>{errorMessage}</span>
            </div>
          {/if}

          <!-- Submit Button -->
          <div class="pt-1">
            <button
              type="submit"
              disabled={submitting}
              class="inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-3 text-sm font-semibold text-[#0A192F] shadow-[0_10px_28px_rgba(212,175,55,0.28)] transition-all duration-200 hover:bg-[#E5C158] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3D98B]"
            >
              <GoldIcon name="send" class="h-4 w-4 shrink-0" />
              <span>{submitting ? 'Enviando solicitud...' : 'Enviar al Buzón de Servicio'}</span>
            </button>
          </div>

          <!-- Confidential Footer Note -->
          <p class="flex items-center justify-center gap-1.5 border-t border-[#D4AF37]/20 pt-4 text-center text-xs text-[#CBD5E1]/75">
            <GoldIcon name="lock" class="h-3.5 w-3.5 shrink-0 text-[#E5C158]/80" />
            <span>La Iglesia de Jesucristo de los Santos de los Últimos Días • Confidencial</span>
          </p>
        </form>
      {/if}
    </FiligreeFrame>
  </div>
</section>
