<script lang="ts">
    import { NAV_ANCHORS } from './lib/data/tripticoData';
    import BackToTopButton from './lib/components/buttons/BackToTopButton.svelte';
    import ScrollDownButton from './lib/components/buttons/ScrollDownButton.svelte';
    import Footer from './lib/components/home/Footer.svelte';
    import Header from './lib/components/home/Header.svelte';
    import HeroSection from './lib/components/home/HeroSection.svelte';
    import InvitationSection from './lib/components/InvitationSection.svelte';
    import MitoRealidadGame from './lib/components/MitoRealidadGame.svelte';
    import QuestionsDeck from './lib/components/QuestionsDeck.svelte';
    import ToastNotification from './lib/components/ui/ToastNotification.svelte';
    import Triptych3DViewer from './lib/components/Triptych3DViewer.svelte';
    import TriptychSections from './lib/components/TriptychSections.svelte';
    import WelcomeMailboxSection from './lib/components/WelcomeMailboxSection.svelte';

    type FaceView = 'todas' | 'cara1' | 'cara2' | 'cara3';

    let activeSection = $state<string>( 'que-es' );
    let activeFace = $state<FaceView>( 'todas' );
    let showBackToTop = $state<boolean>( false );
    let toastMessage = $state<string | null>( null );
    let toastTimer: ReturnType<typeof setTimeout> | null = null;

    function showToast( message: string ): void {
        toastMessage = message;
        if ( toastTimer ) clearTimeout( toastTimer );
        toastTimer = setTimeout( (): void => {
            toastMessage = null;
        }, 3400 );
    }

    function navigateToSection( sectionId: string ): void {
        activeSection = sectionId;

        if ( activeFace !== 'todas' ) {
            if ( sectionId === 'que-es' ) activeFace = 'cara1';
            else if ( sectionId === 'pilares' ) activeFace = 'cara2';
            else if ( sectionId === 'ministracion' ) activeFace = 'cara3';
        }

        requestAnimationFrame( (): void => {
            const target: HTMLElement | null = document.getElementById( sectionId );
            if ( target ) {
                target.scrollIntoView( { behavior: 'smooth', block: 'start' } );
            }
        } );
    }

    function scrollToTop(): void {
        window.scrollTo( { top: 0, behavior: 'smooth' } );
    }

    function handleExploreTriptych(): void {
        const target: HTMLElement | null = document.getElementById( 'triptico-3d' );
        if ( target ) {
            target.scrollIntoView( { behavior: 'smooth', block: 'start' } );
        }
    }

    $effect( () => {
        function handleScroll(): void {
            showBackToTop = window.scrollY > 420;

            const offset: number = 180;
            for ( let i: number = NAV_ANCHORS.length - 1; i >= 0; i-- ) {
                const anchor = NAV_ANCHORS[ i ];
                const el: HTMLElement | null = document.getElementById( anchor.id );
                if ( el && el.getBoundingClientRect().top <= offset ) {
                    activeSection = anchor.id;
                    break;
                }
            }
        }

        window.addEventListener( 'scroll', handleScroll, { passive: true } );
        return () => {
            window.removeEventListener( 'scroll', handleScroll );
            if ( toastTimer ) clearTimeout( toastTimer );
        };
    } );
</script>

<div class="ceremonial-backdrop min-h-screen text-[#F8FAFC]">
    <!-- Top Bar -->
    <Header
        {activeSection}
        onNavigateSection={navigateToSection}
        onScrollToTop={scrollToTop}
    />

    <main id="inicio">
        <!-- A. FULL-SCREEN HERO SECTION -->
        <HeroSection onExploreTriptych={handleExploreTriptych} />

        <!-- B. INTERACTIVE 3D FOLDABLE DIGITAL TRIPTYCH -->
        <div
            id="triptico-3d"
            class="scroll-mt-14 flex min-h-[calc(100dvh-3.5rem)] flex-col justify-between border-t border-[#D4AF37]/15 bg-[#071224]/80 pt-8 pb-5 sm:pt-10 sm:pb-6"
        >
            <div class="my-auto w-full">
                <Triptych3DViewer onSelectSection={navigateToSection} />
            </div>
            <div class="mt-4 flex justify-center">
                <ScrollDownButton
                    ariaLabel="Bajar a Qué es el Quórum"
                    onClick={() => navigateToSection( 'que-es' )}
                />
            </div>
        </div>

        <!-- C. SECTIONS 1, 2 & 3 (CARAS 1, 2 Y 3 DEL TRÍPTICO) -->
        <div class="flex min-h-[calc(100dvh-3.5rem)] flex-col justify-between border-t border-[#D4AF37]/15 bg-[#0F2342]/55 pt-10 pb-5 sm:pt-14 sm:pb-6">
            <div class="my-auto w-full">
                <TriptychSections
                    {activeFace}
                    onChangeFace={( face: FaceView ): void => {
                        activeFace = face;
                    }}
                />
            </div>
            <div class="mt-6 flex justify-center">
                <ScrollDownButton
                    ariaLabel="Bajar a Preguntas sin Filtro"
                    onClick={() => navigateToSection( 'preguntas' )}
                />
            </div>
        </div>

        <!-- D. SECTION 4: MAZO INTERACTIVO "PREGUNTAS SIN FILTRO" -->
        <div
            id="preguntas"
            class="scroll-mt-14 flex min-h-[calc(100dvh-3.5rem)] flex-col justify-between border-t border-[#D4AF37]/15 bg-[#071224]/80 pt-10 pb-5 sm:pt-12 sm:pb-6"
        >
            <div class="my-auto w-full">
                <QuestionsDeck />
            </div>
            <div class="mt-5 flex justify-center">
                <ScrollDownButton
                    ariaLabel="Bajar al juego Mito o Realidad"
                    onClick={() => navigateToSection( 'mito-realidad' )}
                />
            </div>
        </div>

        <!-- E. SECTION 5: JUEGO INTERACTIVO "MITO O REALIDAD" -->
        <div
            id="mito-realidad"
            class="scroll-mt-14 flex min-h-[calc(100dvh-3.5rem)] flex-col justify-between border-t border-[#D4AF37]/15 bg-[#0F2342]/55 pt-10 pb-5 sm:pt-12 sm:pb-6"
        >
            <div class="my-auto w-full">
                <MitoRealidadGame onNotify={showToast} />
            </div>
            <div class="mt-5 flex justify-center">
                <ScrollDownButton
                    ariaLabel="Bajar a Te Invitamos a Asistir"
                    onClick={() => navigateToSection( 'visitanos' )}
                />
            </div>
        </div>

        <!-- F. SECTION 6: INVITACIÓN, UBICACIÓN Y TARJETA DE PRESENTACIÓN DIGITAL -->
        <div
            id="visitanos"
            class="scroll-mt-14 flex min-h-[calc(100dvh-3.5rem)] flex-col justify-between border-t border-[#D4AF37]/15 bg-[#071224]/80 pt-10 pb-5 sm:pt-12 sm:pb-6"
        >
            <div class="my-auto w-full">
                <InvitationSection onNotify={showToast} />
            </div>
            <div class="mt-5 flex justify-center">
                <ScrollDownButton
                    ariaLabel="Bajar al Buzón de Bienvenida y Servicio"
                    onClick={() => navigateToSection( 'buzon' )}
                />
            </div>
        </div>

        <!-- G. SECTION 7: BUZÓN DE BIENVENIDA Y SERVICIO -->
        <div
            id="buzon"
            class="scroll-mt-14 flex min-h-[calc(100dvh-3.5rem)] flex-col justify-between border-t border-[#D4AF37]/15 bg-[#0F2342]/55 pt-10 pb-5 sm:pt-12 sm:pb-6"
        >
            <div class="my-auto w-full">
                <WelcomeMailboxSection onNotify={showToast} />
            </div>
            <div class="mt-5 flex justify-center">
                <ScrollDownButton
                    ariaLabel="Bajar al pie de página"
                    onClick={() => navigateToSection( 'footer' )}
                />
            </div>
        </div>
    </main>

    <Footer />

    <BackToTopButton
        visible={showBackToTop}
        onScrollToTop={scrollToTop}
    />

    <ToastNotification message={toastMessage} />
</div>
