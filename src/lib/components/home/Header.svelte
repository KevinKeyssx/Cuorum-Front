<script lang="ts">
    import { BRAND_ASSETS, MAPS_URL, NAV_ANCHORS } from '@/lib/data/tripticoData';
    import GoldIcon from '../GoldIcon.svelte';

    interface Props {
        activeSection		: string;
        onNavigateSection	: ( sectionId: string ) => void;
        onScrollToTop		: () => void;
    }

    let { activeSection, onNavigateSection, onScrollToTop }: Props = $props();

    function handleBrandClick( event: MouseEvent ): void {
        event.preventDefault();
        onScrollToTop();
    }

    function handleAnchorClick( event: MouseEvent, sectionId: string ): void {
        event.preventDefault();
        onNavigateSection( sectionId );
    }
</script>

<header class="sticky top-0 z-40 border-b border-[#D4AF37]/20 bg-[#0A192F]/90 backdrop-blur-md">
    <div class="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:gap-6 sm:px-6 lg:gap-8">
        <!-- Zone 1: Single-line Brand Wordmark + Logo -->
        <a
            href="#inicio"
            onclick={handleBrandClick}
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

        <!-- Zone 2: Concise single-line text navigation links -->
        <nav
            aria-label="Navegación principal"
            class="hidden items-center gap-6 text-sm font-medium text-[#CBD5E1] md:flex"
        >
            {#each NAV_ANCHORS as anchor (anchor.id)}
                <a
                    href={`#${anchor.id}`}
                    onclick={( event: MouseEvent ): void => handleAnchorClick( event, anchor.id )}
                    class="whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#E5C158] {activeSection ===
                    anchor.id
                        ? 'text-[#E5C158] underline decoration-[#D4AF37]/70 underline-offset-8'
                        : ''}"
                >
                    {anchor.shortLabel}
                </a>
            {/each}
        </nav>

        <!-- Zone 3: Primary action -->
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
