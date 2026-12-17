<script lang="ts">
    import { BRAND_ASSETS } from '@/lib/data/tripticoData';
    import GitHubButton from '../buttons/GitHubButton.svelte';
    import PoweredButton from '../buttons/PoweredButton.svelte';
</script>

<!-- G. OFFICIAL FOOTER -->
<footer id="footer" class="scroll-mt-14 border-t border-gold-500/25 bg-[#071224]/90">
    <div class="mx-auto max-w-6xl px-4 py-10 text-center sm:px-6">
        <div class="mx-auto mb-4 flex justify-center">
            <img
                src      = { BRAND_ASSETS.logo }
                alt      = "Logo Quórum de Élderes Barrio La Cisterna"
                width    = "176"
                height   = "176"
                loading  = "lazy"
                decoding = "async"
                class    = "h-44 w-44 rounded-full object-contain drop-shadow-[0_6px_18px_rgba(212,175,55,0.22)]"
            />
        </div>

        <div class="mx-auto mb-4 flex max-w-45 items-center justify-center gap-2.5" aria-hidden="true">
            <div class="h-px flex-1 bg-linear-to-r from-transparent to-gold-500/55"></div>
            <div class="h-1.5 w-1.5 rotate-45 border border-gold-500/80"></div>
            <div class="h-px flex-1 bg-linear-to-l from-transparent to-gold-500/55"></div>
        </div>

        <p class="font-display text-xs tracking-[0.12em] text-gold-400/95 sm:text-sm">
            La Iglesia de Jesucristo de los Santos de los Últimos Días • Quórum de Élderes Barrio La Cisterna
        </p>

        <p class="mt-2 text-xs text-mist/75">
            Fernández Albano 095, La Cisterna • Domingos 10:00 hrs
        </p>
    </div>

    <!-- Bottom Credits Strip -->
    <div class="border-t border-gold-500/15 bg-[#040A14]">
        <div class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-4 sm:flex-row sm:px-6">
            <PoweredButton />
            <GitHubButton />
        </div>
    </div>
</footer>
