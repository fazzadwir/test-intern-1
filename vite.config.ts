import adapter from '@sveltejs/adapter-auto';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, type Plugin } from 'vite';

/**
 * Guards SvelteKit's client `window.fetch = ...` assignment in sandboxed iframes
 * where `window.fetch` is defined as a getter-only property.
 */
function safeSvelteKitFetchPlugin(): Plugin {
	return {
		name: 'safe-sveltekit-window-fetch',
		enforce: 'pre',
		transform(code, id) {
			const cleanId = id.split('?')[0].replace(/\\/g, '/');
			if (!cleanId.includes('@sveltejs/kit/src/runtime/client/fetcher.js')) {
				return null;
			}
			const patched = code.replace(
				/window\.fetch\s*=\s*\((input,\s*init\)\s*=>\s*\{[\s\S]*?\n\t\};)/g,
				'try { window.fetch = ($1 } catch {}'
			);
			return patched !== code ? { code: patched, map: null } : null;
		}
	};
}

export default defineConfig({
	plugins: [
		safeSvelteKitFetchPlugin(),
		tailwindcss(),
		sveltekit({
			adapter: adapter()
		})
	],
	server: {
		// HMR is disabled in AI Studio via DISABLE_HMR env var.
		hmr: process.env.DISABLE_HMR !== 'true',
		watch: process.env.DISABLE_HMR === 'true' ? null : {}
	}
});
