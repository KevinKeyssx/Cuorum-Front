<script lang="ts">
    import GoldIcon from '../GoldIcon.svelte';

    interface Props {
        message	: string | null;
    }

    let { message }: Props = $props();
</script>

{#if message}
    <div
        role="status"
        aria-live="polite"
        class="fixed bottom-5 left-1/2 z-50 flex max-w-[90vw] -translate-x-1/2 items-center gap-2.5 rounded-lg border border-[#E5C158]/55 bg-[#0F2342]/95 px-4 py-3 text-xs font-medium text-[#F8FAFC] shadow-2xl backdrop-blur-md sm:text-sm"
    >
        <GoldIcon name="check" class="h-4 w-4 shrink-0 text-[#E5C158]" />
        <span>{message}</span>
    </div>
{/if}
