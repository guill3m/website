import cloudflare from '@astrojs/cloudflare'
import mdx from '@astrojs/mdx'
import react from '@astrojs/react'
import sitemap from '@astrojs/sitemap'
import { d1, r2 } from '@emdash-cms/cloudflare'
import { textBlocksPlugin } from '@guill3m/text-blocks'
import { defineConfig, envField } from 'astro/config'
import emdash from 'emdash/astro'
import icon from './src/assets/icon.svg'

const site = 'https://www.guillemandreu.com'

export default defineConfig({
	output: 'server',
	adapter: cloudflare({
		imageService: 'compile',
		sessionKVBindingName: 'SESSION',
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
		emdash({
			admin: { logo: icon.toString() },
			mcp: false,
			database: d1({ binding: 'CMS_DB' }),
			storage: r2({ binding: 'MEDIA' }),
			plugins: [textBlocksPlugin()],
			siteUrl: site,
		}),
		mdx(),
		react(),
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
	vite: {
		build: {
			sourcemap: true,
		},
	},
})
