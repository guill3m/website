import cloudflare from '@astrojs/cloudflare'
import mdx from '@astrojs/mdx'
import sitemap from '@astrojs/sitemap'
import { defineConfig, envField } from 'astro/config'

const site = 'https://www.guillemandreu.com'

export default defineConfig({
	adapter: cloudflare({
		imageService: 'compile',
	}),
	build: {
		inlineStylesheets: 'never',
	},
	env: {
		schema: {
			LASTFM_API_KEY: envField.string({
				context: 'server',
				access: 'secret',
			}),
			UMAMI_ANALYTICS_HOST: envField.string({
				context: 'client',
				access: 'public',
				optional: true,
			}),
			UMAMI_ANALYTICS_ID: envField.string({
				context: 'client',
				access: 'public',
				optional: true,
			}),
			UMAMI_ANALYTICS_SCRIPT: envField.string({
				context: 'client',
				access: 'public',
				optional: true,
			}),
		},
	},
	integrations: [
		mdx(),
		sitemap({
			lastmod: new Date(),
			namespaces: {
				image: false,
				news: false,
				video: false,
				xhtml: false,
			},
			serialize(item) {
				switch (item.url) {
					case `${site}/`:
						item.priority = 1.0
						break
					case `${site}/about/`:
					case `${site}/contact/`:
					case `${site}/work/`:
						item.priority = 0.9
						break
					case `${site}/ai/`:
						item.priority = 0.7
						break
					case `${site}/privacy/`:
						item.priority = 0.6
						break
					default:
						item.priority = 0.8
						break
				}
				return item
			},
		}),
	],
	prefetch: {
		prefetchAll: true,
	},
	security: {
		csp: {
			directives: [
				"default-src 'self'",
				"child-src 'none'",
				"connect-src 'self' https://stats.guill3m.me",
				"frame-ancestors 'none'",
				"img-src 'self' https://lastfm-img.freetls.fastly.net/i/u/",
				"media-src 'none'",
				"object-src 'none'",
			],
			scriptDirective: {
				resources: ["'self'", 'https://stats.guill3m.me/script.js'],
			},
		},
	},
	site,
	trailingSlash: 'always',
	vite: {
		build: {
			sourcemap: true,
		},
	},
})
