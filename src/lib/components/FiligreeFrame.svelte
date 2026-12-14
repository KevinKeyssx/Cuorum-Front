<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    children: Snippet;
    class?: string;
    ornateCorners?: boolean;
    subtle?: boolean;
  }

  let {
    children,
    class: className = '',
    ornateCorners = true,
    subtle = false,
  }: Props = $props();
</script>

<div
  class="relative rounded-xl border {subtle
    ? 'border-[#D4AF37]/25 bg-[#132C50]/75'
    : 'border-[#D4AF37]/45 bg-[#132C50]/90'} shadow-[0_18px_45px_rgba(4,10,22,0.45)] {className}"
>
  <!-- Inner hairline architectural border matching the physical triptych -->
  <div
    class="pointer-events-none absolute inset-[6px] rounded-[8px] border {subtle
      ? 'border-[#D4AF37]/15'
      : 'border-[#D4AF37]/25'}"
    aria-hidden="true"
  ></div>

  {#if ornateCorners}
    <!-- Top-left filigree corner -->
    <svg
      class="pointer-events-none absolute top-2.5 left-2.5 h-6 w-6 text-[#D4AF37]/75"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3 29V11C3 6.58 6.58 3 11 3H29"
        stroke="currentColor"
        stroke-width="1.35"
        stroke-linecap="round"
      />
      <path
        d="M8 22C8 14.2 14.2 8 22 8"
        stroke="currentColor"
        stroke-width="1"
        stroke-linecap="round"
        opacity="0.7"
      />
      <circle cx="9.5" cy="9.5" r="1.6" fill="currentColor" />
    </svg>

    <!-- Top-right filigree corner -->
    <svg
      class="pointer-events-none absolute top-2.5 right-2.5 h-6 w-6 rotate-90 text-[#D4AF37]/75"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3 29V11C3 6.58 6.58 3 11 3H29"
        stroke="currentColor"
        stroke-width="1.35"
        stroke-linecap="round"
      />
      <path
        d="M8 22C8 14.2 14.2 8 22 8"
        stroke="currentColor"
        stroke-width="1"
        stroke-linecap="round"
        opacity="0.7"
      />
      <circle cx="9.5" cy="9.5" r="1.6" fill="currentColor" />
    </svg>

    <!-- Bottom-left filigree corner -->
    <svg
      class="pointer-events-none absolute bottom-2.5 left-2.5 h-6 w-6 -rotate-90 text-[#D4AF37]/75"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3 29V11C3 6.58 6.58 3 11 3H29"
        stroke="currentColor"
        stroke-width="1.35"
        stroke-linecap="round"
      />
      <path
        d="M8 22C8 14.2 14.2 8 22 8"
        stroke="currentColor"
        stroke-width="1"
        stroke-linecap="round"
        opacity="0.7"
      />
      <circle cx="9.5" cy="9.5" r="1.6" fill="currentColor" />
    </svg>

    <!-- Bottom-right filigree corner -->
    <svg
      class="pointer-events-none absolute right-2.5 bottom-2.5 h-6 w-6 rotate-180 text-[#D4AF37]/75"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3 29V11C3 6.58 6.58 3 11 3H29"
        stroke="currentColor"
        stroke-width="1.35"
        stroke-linecap="round"
      />
      <path
        d="M8 22C8 14.2 14.2 8 22 8"
        stroke="currentColor"
        stroke-width="1"
        stroke-linecap="round"
        opacity="0.7"
      />
      <circle cx="9.5" cy="9.5" r="1.6" fill="currentColor" />
    </svg>
  {/if}

  <div class="relative z-10">
    {@render children()}
  </div>
</div>
