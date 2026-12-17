<script lang="ts">
    import { onMount } from 'svelte';
    import StarIcon from './StarIcon.svelte';

    interface GitHubRepoResponse {
        stargazers_count?	: unknown;
    }

    let stars = $state<number>( 0 );

    const repoUrl: string = import.meta.env.VITE_GITHUB_REPO_URL ?? '';
    const repoApiUrl: string = import.meta.env.VITE_GITHUB_API_URL ?? '';

    onMount( async (): Promise<void> => {
        if ( !repoApiUrl ) return;
        try {
            const response: Response = await fetch( repoApiUrl );
            if ( response.ok ) {
                const data: GitHubRepoResponse = ( await response.json() ) as GitHubRepoResponse;
                if ( typeof data.stargazers_count === 'number' ) {
                    stars = data.stargazers_count;
                }
            }
        } catch {
            // Keep default 0 stars when offline or rate-limited
        }
    } );

    function handleOpenRepo(): void {
        if ( typeof window === 'undefined' || !repoUrl ) return;
        window.open( repoUrl, '_blank', 'noopener,noreferrer' );
    }
</script>

<button
    type       = "button"
    class      = "group relative inline-flex h-9 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-xl border border-gold-500/35 bg-navy-850/90 px-4 py-2 text-xs font-semibold text-ivory whitespace-nowrap shadow-xs transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-gold-400/80 hover:bg-navy-800 hover:ring-2 hover:ring-gold-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400/50 active:scale-[0.98]"
    onclick    = { handleOpenRepo }
    aria-label = "Ver repositorio en GitHub"
>
    <span
        class       = "pointer-events-none absolute right-0 -mt-12 h-32 w-8 translate-x-12 rotate-12 bg-linear-to-b from-gold-300/30 via-gold-400/20 to-transparent transition-all duration-700 ease-out group-hover:-translate-x-44"
        aria-hidden = "true"
    ></span>

    <div class="relative flex items-center gap-2">
        <svg class="size-4 shrink-0 text-gold-400" viewBox="0 0 1024 1024" fill="none" aria-hidden="true">
            <path
                fill-rule = "evenodd"
                clip-rule = "evenodd"
                d         = "M8 0C3.58 0 0 3.58 0 8C0 11.54 2.29 14.53 5.47 15.59C5.87 15.66 6.02 15.42 6.02 15.21C6.02 15.02 6.01 14.39 6.01 13.72C4 14.09 3.48 13.23 3.32 12.78C3.23 12.55 2.84 11.84 2.5 11.65C2.22 11.5 1.82 11.13 2.49 11.12C3.12 11.11 3.57 11.7 3.72 11.94C4.44 13.15 5.59 12.81 6.05 12.6C6.12 12.08 6.33 11.73 6.56 11.53C4.78 11.33 2.92 10.64 2.92 7.58C2.92 6.71 3.23 5.99 3.74 5.43C3.66 5.23 3.38 4.41 3.82 3.31C3.82 3.31 4.49 3.1 6.02 4.13C6.66 3.95 7.34 3.86 8.02 3.86C8.7 3.86 9.38 3.95 10.02 4.13C11.55 3.09 12.22 3.31 12.22 3.31C12.66 4.41 12.38 5.23 12.3 5.43C12.81 5.99 13.12 6.7 13.12 7.58C13.12 10.65 11.25 11.33 9.47 11.53C9.76 11.78 10.01 12.26 10.01 13.01C10.01 14.08 10 14.94 10 15.21C10 15.42 10.15 15.67 10.55 15.59C13.71 14.53 16 11.53 16 8C16 3.58 12.42 0 8 0Z"
                transform = "scale(64)"
                fill      = "currentColor"
            />
        </svg>

        <span class="text-ivory">KevinKeyssx</span>

        <span class="flex items-center gap-1 rounded-md border border-gold-500/30 bg-gold-500/15 px-1.5 py-0.5 font-mono text-[11px] text-gold-300">
            <StarIcon />
            <span class="mt-0.5">{stars}</span>
        </span>
    </div>
</button>
