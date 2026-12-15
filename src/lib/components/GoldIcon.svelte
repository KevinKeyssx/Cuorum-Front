<script lang="ts">
  export type IconName =
    | 'scriptures'
    | 'hands'
    | 'family'
    | 'light'
    | 'homeVisit'
    | 'temple'
    | 'council'
    | 'blessing'
    | 'mapPin'
    | 'calendar'
    | 'share'
    | 'shuffle'
    | 'rotate'
    | 'bookOpen'
    | 'arrowUp'
    | 'contact'
    | 'check'
    | 'chevronLeft'
    | 'chevronRight'
    | 'layers'
    | 'grid'
    | 'eye'
    | 'x'
    | 'sparkles'
    | 'flame'
    | 'trophy'
    | 'mail'
    | 'send'
    | 'lock';

  interface Props {
    name: IconName;
    class?: string;
  }

  let { name, class: className = 'h-6 w-6' }: Props = $props();
</script>

<svg
  class={className}
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
  aria-hidden="true"
>
  {#if name === 'scriptures'}
    <path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H12v16H4.5A2.5 2.5 0 0 0 2 21.5V5.5Z" />
    <path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H12v16h7.5a2.5 2.5 0 0 1 2.5 2.5V5.5Z" />
    <path d="M6 7.5h3" />
    <path d="M6 11h3" />
    <path d="M15 7.5h3" />
    <path d="M15 11h3" />
  {:else if name === 'hands'}
    <path d="M11 14h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16" />
    <path d="m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9" />
    <path d="m2 15 6 6" />
    <path d="M19.5 6.5c.8-.8.8-2 0-2.8a2 2 0 0 0-2.8 0L16 4.4l-.7-.7a2 2 0 0 0-2.8 2.8l3.5 3.5 3.5-3.5Z" />
  {:else if name === 'family'}
    <circle cx="8" cy="7" r="2.5" />
    <circle cx="16" cy="7" r="2.5" />
    <circle cx="12" cy="11.5" r="2" />
    <path d="M3.5 19.5a4.5 4.5 0 0 1 6.2-4.15" />
    <path d="M20.5 19.5a4.5 4.5 0 0 0-6.2-4.15" />
    <path d="M8.5 20a3.5 3.5 0 0 1 7 0" />
  {:else if name === 'light'}
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2.5" />
    <path d="M12 19.5V22" />
    <path d="m4.93 4.93 1.77 1.77" />
    <path d="m17.3 17.3 1.77 1.77" />
    <path d="M2 12h2.5" />
    <path d="M19.5 12H22" />
    <path d="m6.7 17.3-1.77 1.77" />
    <path d="m19.07 4.93-1.77 1.77" />
  {:else if name === 'homeVisit'}
    <path d="M3 10.5 12 3l9 7.5" />
    <path d="M5.5 9.5V20h13V9.5" />
    <path d="M12 16.5c1.9-1.25 3.1-2.3 3.1-3.65a1.85 1.85 0 0 0-3.1-1.35 1.85 1.85 0 0 0-3.1 1.35c0 1.35 1.2 2.4 3.1 3.65Z" />
  {:else if name === 'temple'}
    <path d="M12 2v4" />
    <path d="M10.5 6h3L14 11h-4l.5-5Z" />
    <path d="M6 11h12v9H6z" />
    <path d="M3 20h18" />
    <path d="M9.5 20v-4.5a2.5 2.5 0 0 1 5 0V20" />
    <path d="M7.5 11V8.5L9 7.5" />
    <path d="M16.5 11V8.5L15 7.5" />
  {:else if name === 'council'}
    <circle cx="12" cy="7" r="2.5" />
    <circle cx="5.5" cy="9.5" r="2" />
    <circle cx="18.5" cy="9.5" r="2" />
    <path d="M7.5 20a4.5 4.5 0 0 1 9 0" />
    <path d="M2 20a3.5 3.5 0 0 1 4.5-3.35" />
    <path d="M22 20a3.5 3.5 0 0 0-4.5-3.35" />
  {:else if name === 'blessing'}
    <path d="M12 21s-6.5-4.35-8.5-8.2A5.15 5.15 0 0 1 12 6.8a5.15 5.15 0 0 1 8.5 6C18.5 16.65 12 21 12 21Z" />
    <path d="M12 9.5v5" />
    <path d="M9.5 12h5" />
  {:else if name === 'mapPin'}
    <path d="M12 21s7-5.7 7-11a7 7 0 1 0-14 0c0 5.3 7 11 7 11Z" />
    <circle cx="12" cy="10" r="2.5" />
  {:else if name === 'calendar'}
    <rect x="3" y="4.5" width="18" height="16.5" rx="2" />
    <path d="M16 2.5v4" />
    <path d="M8 2.5v4" />
    <path d="M3 9.5h18" />
    <path d="M8.5 14h2.5" />
    <path d="M13 14h2.5" />
    <path d="M8.5 17.5h2.5" />
  {:else if name === 'share'}
    <circle cx="18" cy="5" r="2.5" />
    <circle cx="6" cy="12" r="2.5" />
    <circle cx="18" cy="19" r="2.5" />
    <path d="m8.2 13.2 7.6 4.5" />
    <path d="m15.8 6.3-7.6 4.5" />
  {:else if name === 'shuffle'}
    <path d="M16 3h5v5" />
    <path d="M4 20 21 3" />
    <path d="M21 16v5h-5" />
    <path d="M15 15l6 6" />
    <path d="M4 4l5 5" />
  {:else if name === 'rotate'}
    <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
    <path d="M3 3v5h5" />
  {:else if name === 'bookOpen'}
    <path d="M3 5.5 9 4l6 1.5L21 4v14.5L15 20l-6-1.5L3 20V5.5Z" />
    <path d="M9 4v14.5" />
    <path d="M15 5.5V20" />
  {:else if name === 'arrowUp'}
    <path d="m18 15-6-6-6 6" />
  {:else if name === 'contact'}
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <circle cx="9.5" cy="10.5" r="2" />
    <path d="M6.5 16a3 3 0 0 1 6 0" />
    <path d="M15 9.5h3" />
    <path d="M15 13h3" />
  {:else if name === 'check'}
    <path d="m5 12.5 4.2 4.2L19 7" />
  {:else if name === 'chevronLeft'}
    <path d="m15 18-6-6 6-6" />
  {:else if name === 'chevronRight'}
    <path d="m9 18 6-6-6-6" />
  {:else if name === 'layers'}
    <path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z" />
    <path d="m3 12 9 4.5 9-4.5" />
    <path d="m3 16.5 9 4.5 9-4.5" />
  {:else if name === 'grid'}
    <rect x="3" y="3" width="7" height="7" rx="1" />
    <rect x="14" y="3" width="7" height="7" rx="1" />
    <rect x="3" y="14" width="7" height="7" rx="1" />
    <rect x="14" y="14" width="7" height="7" rx="1" />
  {:else if name === 'eye'}
    <path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12Z" />
    <circle cx="12" cy="12" r="2.8" />
  {:else if name === 'x'}
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  {:else if name === 'sparkles'}
    <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3Z" />
  {:else if name === 'flame'}
    <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5Z" />
  {:else if name === 'trophy'}
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
    <path d="M4 22h16" />
    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
  {:else if name === 'mail'}
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  {:else if name === 'send'}
    <path d="M22 2 11 13" />
    <path d="m22 2-7 20-4-9-9-4 20-7Z" />
  {:else if name === 'lock'}
    <rect x="5" y="11" width="14" height="10" rx="2" />
    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
  {/if}
</svg>
