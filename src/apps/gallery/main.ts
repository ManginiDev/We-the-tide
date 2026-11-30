import '$src/ui/theme.css';
import { mount } from 'svelte';
import { initTheme } from '$src/ui/theme';
import GalleryShell from './GalleryShell.svelte';

initTheme();
mount(GalleryShell, { target: document.getElementById('app')! });
