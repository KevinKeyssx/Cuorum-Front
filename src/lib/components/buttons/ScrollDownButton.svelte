<script lang="ts">
    interface Props {
        label?		: string;
        ariaLabel	: string;
        onClick		: () => void;
    }

    let { label = 'Desliza', ariaLabel, onClick }: Props = $props();
</script>

<button
    type="button"
    onclick={onClick}
    aria-label={ariaLabel}
    class="group inline-flex cursor-pointer flex-col items-center gap-1.5 text-[#E5C158]/75 transition-colors duration-200 hover:text-[#F3D98B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5C158]"
>
    <span
        class="relative flex h-9 w-5.5 justify-center rounded-full border-2 border-[#D4AF37]/65 bg-[#0A192F]/50 pt-1.5 transition-colors duration-200 group-hover:border-[#E5C158]"
        aria-hidden="true"
    >
        <span class="hero-scroll-wheel h-1.5 w-1 rounded-full bg-[#E5C158] shadow-[0_0_8px_rgba(229,193,88,0.85)]"></span>
    </span>
    {#if label}
        <span class="text-[10px] font-medium tracking-[0.22em] uppercase">
            {label}
        </span>
    {/if}
</button>
