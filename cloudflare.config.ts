import { bindings, defineConfig, triggers } from 'cf/config'

/**
 * Secret-like files were detected but not read or migrated: .env.local, dist/server/.dev.vars. Only `secrets.required` entries are migrated.
 * @see https://developers.cloudflare.com/workers/configuration/secrets/
 */

export default defineConfig({
	worker: {
		name: 'website',
		compatibilityDate: '2026-11-23',
		compatibilityFlags: ['nodejs_compat'],
		entrypoint: './src/worker.ts',
		workersDev: false,
		previewUrls: false,
		observability: {
			issues: {
				enabled: true,
			},
			logs: {
				enabled: true,
			},
			traces: {
				enabled: true,
			},
		},
		assets: {
			notFoundHandling: '404-page',
		},
		domains: ['www.guillemandreu.com'],
		triggers: [
			triggers.scheduled({
				schedule: '* * * * *',
			}),
		],
		env: {
			EMDASH_ENCRYPTION_KEY: bindings.secret(),
			LASTFM_API_KEY: bindings.secret(),
			CMS_DB: bindings.d1({
				name: 'website-cms-db',
				id: '8109ac18-9615-47c3-babc-50181a4edc93',
			}),
			SESSION: bindings.kv({
				id: '916e1879c20d47e69dee6cc337c8bf47',
			}),
			MEDIA: bindings.r2({
				name: 'website-media',
			}),
			ASSETS: bindings.assets(),
		},
	},
})
