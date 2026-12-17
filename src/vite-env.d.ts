/// <reference types="vite/client" />

interface ImportMetaEnv {
    readonly VITE_WEB3FORMS_ACCESS_KEY?	: string;
    readonly VITE_GITHUB_REPO_URL?		: string;
    readonly VITE_GITHUB_API_URL?		: string;
    readonly VITE_PROFILE_URL?			: string;
}

interface ImportMeta {
    readonly env	: ImportMetaEnv;
}
