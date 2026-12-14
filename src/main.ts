import '@fontsource-variable/cinzel';
import '@fontsource-variable/plus-jakarta-sans';
import '@fontsource-variable/plus-jakarta-sans/wght-italic.css';
import { mount } from 'svelte';
import App from './App.svelte';
import './index.css';

const target: HTMLElement | null = document.getElementById( 'app' );

if ( !target ) {
  throw new Error( 'No se encontró el elemento raíz #app para montar la aplicación.' );
}

mount( App, { target } );
