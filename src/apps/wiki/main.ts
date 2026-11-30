import '$src/ui/theme.css';
import '$src/features';
import { mount } from 'svelte';
import { initTheme } from '$src/ui/theme';
import { loadFromStorage } from '$src/core/save';
import { createState } from '$src/core/state';
import WikiShell from './WikiShell.svelte';

// Read-only: the wiki shows live numbers from the player's save, but never writes it.
const { state } = loadFromStorage(localStorage);

initTheme();
mount(WikiShell, { target: document.getElementById('app')!, props: { state: state ?? createState() } });
