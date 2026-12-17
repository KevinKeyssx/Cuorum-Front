<script lang="ts">
    import { BRAND_ASSETS } from '@/lib/data/tripticoData';
    import ScrollDownButton from '../buttons/ScrollDownButton.svelte';
    import GoldIcon from '../GoldIcon.svelte';

    interface Props {
        onExploreTriptych	: () => void;
    }

    let { onExploreTriptych }: Props = $props();

    let tiltX = $state<number>( 0 );
    let tiltY = $state<number>( 0 );
    let glareX = $state<number>( 50 );
    let glareY = $state<number>( 50 );
    let isHovering = $state<boolean>( false );

    const emblemTransform = $derived<string>(
        `rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(${isHovering ? 1.06 : 1})`
    );

    const glareBackground = $derived<string>(
        `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255, 246, 209, 0.18) 0%, rgba(229, 193, 88, 0.06) 35%, transparent 65%)`
    );

    function handleEmblemPointerMove( event: PointerEvent ): void {
        if ( event.pointerType === 'touch' ) return;

        const target: HTMLElement = event.currentTarget as HTMLElement;
        const rect: DOMRect = target.getBoundingClientRect();
        const relX: number = ( event.clientX - rect.left ) / rect.width;
        const relY: number = ( event.clientY - rect.top ) / rect.height;

        isHovering = true;
        tiltY = Math.max( -14, Math.min( 14, ( relX - 0.5 ) * 28 ) );
        tiltX = Math.max( -14, Math.min( 14, -( relY - 0.5 ) * 28 ) );
        glareX = Math.max( 0, Math.min( 100, relX * 100 ) );
        glareY = Math.max( 0, Math.min( 100, relY * 100 ) );
    }

    function handleEmblemPointerLeave(): void {
        isHovering = false;
        tiltX = 0;
        tiltY = 0;
        glareX = 50;
        glareY = 50;
    }
</script>

<section
    aria-label="Portada Quórum de Élderes"
    class="relative flex min-h-[calc(100dvh-3.5rem)] flex-col justify-between overflow-hidden pt-8 pb-5 sm:pt-12 sm:pb-6"
>
    <div class="my-auto mx-auto w-full max-w-6xl px-4 text-center sm:px-6">
        <!-- Interactive 3D Metallic Brand Emblem -->
        <div class="mx-auto mb-5 flex justify-center sm:mb-6">
            <div
                class="perspective-1400 relative inline-flex cursor-pointer items-center justify-center rounded-full"
                role="region"
                aria-label="Emblema interactivo 3D del Quórum de Élderes"
                onpointermove={handleEmblemPointerMove}
                onpointerleave={handleEmblemPointerLeave}
            >
                <!-- Reactive Circular Golden Aura -->
                <div
                    class="pointer-events-none absolute inset-4 rounded-full transition-all duration-500 ease-out {isHovering
                        ? 'scale-110 bg-[#D4AF37]/38 blur-3xl'
                        : 'scale-100 bg-[#D4AF37]/25 blur-2xl'}"
                    aria-hidden="true"
                ></div>

                <!-- 3D Tilting Medallion -->
                <div
                    class="preserve-3d relative rounded-full transition-transform {isHovering
                        ? 'duration-150 ease-out'
                        : 'duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]'}"
                    style:transform={emblemTransform}
                >
                    <img
                        src           = { BRAND_ASSETS.logo }
                        alt           = "Emblema Quórum de Élderes Barrio La Cisterna"
                        width         = "320"
                        height        = "320"
                        fetchpriority = "high"
                        decoding      = "async"
                        class         = "relative h-48 w-48 rounded-full object-contain transition-[filter] duration-300 sm:h-72 sm:w-72 lg:h-80 lg:w-80 {isHovering
                            ? '[filter:drop-shadow(0_20px_30px_rgba(4,10,22,0.8))_drop-shadow(0_0_26px_rgba(229,193,88,0.42))]'
                            : '[filter:drop-shadow(0_14px_24px_rgba(4,10,22,0.7))_drop-shadow(0_0_20px_rgba(212,175,55,0.32))]'}"
                    />

                    <!-- Subtle Specular Metallic Highlight Following Cursor -->
                    <div
                        class="pointer-events-none absolute inset-3 rounded-full mix-blend-screen transition-opacity duration-300 {isHovering
                            ? 'opacity-100'
                            : 'opacity-0'}"
                        style:background={glareBackground}
                        aria-hidden="true"
                    ></div>
                </div>
            </div>
        </div>

        <!-- Ceremonial Kicker -->
        <div class="mx-auto flex items-center justify-center gap-3 text-[11px] font-semibold tracking-[0.22em] text-[#E5C158] sm:text-xs">
            <span class="hidden h-px w-10 bg-gradient-to-r from-transparent to-[#D4AF37]/70 sm:block" aria-hidden="true"></span>
            <span>PUERTAS ABIERTAS • BARRIO LA CISTERNA</span>
            <span class="hidden h-px w-10 bg-gradient-to-l from-transparent to-[#D4AF37]/70 sm:block" aria-hidden="true"></span>
        </div>

        <h1 class="gold-text-gradient mx-auto mt-3 max-w-4xl font-display text-4xl font-bold tracking-[0.06em] sm:mt-4 sm:text-5xl lg:text-6xl">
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

        <!-- Single Primary CTA to Scroll to 3D Triptych -->
        <div class="mt-7 flex justify-center">
            <button
                type="button"
                onclick={onExploreTriptych}
                class="group inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-[#D4AF37] px-6 py-3 text-sm font-semibold text-[#0A192F] shadow-[0_10px_28px_rgba(212,175,55,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E5C158] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3D98B] sm:text-base"
            >
                <span>Explorar Tríptico 3D</span>
                <GoldIcon
                    name="arrowUp"
                    class="h-4 w-4 shrink-0 rotate-180 transition-transform duration-200 group-hover:translate-y-0.5"
                />
            </button>
        </div>
    </div>

    <div class="mt-5 flex justify-center">
        <ScrollDownButton
            ariaLabel="Bajar a la sección del tríptico 3D"
            onClick={onExploreTriptych}
        />
    </div>
</section>
