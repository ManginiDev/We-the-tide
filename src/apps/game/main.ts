import '$src/ui/theme.css';
import '$src/features';
import { mount } from 'svelte';
import { initTheme } from '$src/ui/theme';
import { createApi } from '$src/core/api';
import { Engine } from '$src/core/engine';
import { loadFromStorage, saveToStorage } from '$src/core/save';
import { formatDuration } from './time';
import GameShell from './GameShell.svelte';

const AUTOSAVE_MS = 30_000;

const loaded = loadFromStorage(localStorage);
const engine = new Engine(loaded.state ?? undefined);

if (loaded.error) engine.log('log.saveError', { error: loaded.error });

const away = engine.catchUp();
if (away > 60_000) engine.log('log.offline', { time: formatDuration(away) });
engine.start();

const save = () => saveToStorage(engine.state, localStorage);
setInterval(save, AUTOSAVE_MS);
addEventListener('beforeunload', save);

// Public scripting API — intended, documented in the wiki.
window.game = createApi(engine);

initTheme();
mount(GameShell, { target: document.getElementById('app')!, props: { engine, save } });
