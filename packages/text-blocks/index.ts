import { definePlugin, type PluginDescriptor } from 'emdash'
import { name as entrypoint, version } from './package.json'

const id = 'text-blocks'

export function textBlocksPlugin(): PluginDescriptor {
	return {
		id,
		version,
		format: 'native',
		entrypoint,
		componentsEntry: `${entrypoint}/components`,
	}
}

export function createPlugin() {
	return definePlugin({
		id,
		version,
		admin: {
			editorActions: [],
			portableTextBlocks: [
				{
					type: 'callout',
					label: 'Callout',
					description: 'Highlight supporting information',
					category: 'Advanced',
					fields: [
						{
							type: 'text_input',
							action_id: 'title',
							label: 'Title',
						},
						{
							type: 'text_input',
							action_id: 'body',
							label: 'Body',
							multiline: true,
						},
					],
				},
				{
					type: 'social_links',
					label: 'Social Links',
					description: 'List of social links',
					category: 'Advanced',
					fields: [
						{
							type: 'repeater',
							action_id: 'links',
							label: 'Social Links',
							fields: [
								{
									type: 'select',
									action_id: 'platform',
									label: 'Platform',
									options: [
										{ label: 'Bluesky', value: 'bluesky' },
										{ label: 'GitHub', value: 'github' },
										{ label: 'Last.fm', value: 'lastfm' },
										{ label: 'LinkedIn', value: 'linkedin' },
									],
								},
								{
									type: 'text_input',
									action_id: 'label',
									label: 'Label',
								},
								{
									type: 'text_input',
									action_id: 'href',
									label: 'HREF',
								},
							],
						},
					],
				},
			],
		},
	})
}
