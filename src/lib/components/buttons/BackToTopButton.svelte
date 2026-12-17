<script lang="ts">
    import GoldIcon from '../GoldIcon.svelte';

    interface Props {
        visible			: boolean;
        onScrollToTop	: () => void;
    }

    let { visible, onScrollToTop }: Props = $props();
</script>

{#if visible}
    <button
        type="button"
        onclick={onScrollToTop}
        aria-label="Volver arriba"
        class="fixed right-5 bottom-5 z-40 inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[#E5C158]/60 bg-[#0F2342]/95 text-[#E5C158] shadow-[0_8px_24px_rgba(4,10,22,0.65)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#132C50] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C158]"
    >
        <GoldIcon name="arrowUp" class="h-5 w-5" />
    </button>
{/if}
