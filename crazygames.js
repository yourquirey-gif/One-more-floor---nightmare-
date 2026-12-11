// Official CrazyGames HTML5 SDK v3 bridge.
// The game stays playable on GitHub Pages and other non-CrazyGames hosts.
let platformStorage = window.localStorage;
let sdkReady = false;
let gameplayActive = false;

export async function initPlatform() {
  const host = location.hostname;
  const params = new URLSearchParams(location.search);
  const isLocal = host === 'localhost' || host === '127.0.0.1' || params.get('useLocalSdk') === 'true';
  const isCrazyGames = host === 'crazygames.com' || host.endsWith('.crazygames.com');
  if (!isLocal && !isCrazyGames) return false;
  const sdk = window.CrazyGames?.SDK;
  if (!sdk) return false;
  try {
    await sdk.init();
    const env = sdk.environment;
    if (env !== 'local' && env !== 'crazygames') return false;
    sdkReady = true;
    if (sdk.data) {
      platformStorage = sdk.data;
      // Preserve existing guest progress when moving to the platform Data module.
      for (const key of ['omfn_save_v2', 'omfn_best', 'omfn_tutorial_done_v1']) {
        const legacy = window.localStorage.getItem(key);
        if (platformStorage.getItem(key) === null && legacy !== null) platformStorage.setItem(key, legacy);
      }
    }
    const applySettings = settings => {
      const muted = !!settings?.muteAudio || params.get('muteAudio') === 'true';
      window.dispatchEvent(new CustomEvent('omfn-platform-audio-setting', { detail: { muted } }));
    };
    applySettings(sdk.game?.settings || {});
    sdk.game?.addSettingsChangeListener?.(applySettings);
    sdk.game?.loadingStart?.();
    return true;
  } catch (error) {
    console.warn('[CrazyGames] SDK unavailable; using browser storage.', error);
    return false;
  }
}

export function getPlatformStorage() { return platformStorage; }
export function gameplayStart() {
  if (!sdkReady || gameplayActive) return;
  gameplayActive = true;
  try { window.CrazyGames.SDK.game.gameplayStart(); }
  catch (error) { console.warn('[CrazyGames] gameplayStart failed', error); }
}
export function gameplayStop() {
  if (!sdkReady || !gameplayActive) return;
  gameplayActive = false;
  try { window.CrazyGames.SDK.game.gameplayStop(); }
  catch (error) { console.warn('[CrazyGames] gameplayStop failed', error); }
}
export function loadingStop() {
  if (!sdkReady) return;
  try { window.CrazyGames.SDK.game.loadingStop(); }
  catch (error) { console.warn('[CrazyGames] loadingStop failed', error); }
}
