import { defineConfig } from 'cf/config';

export default defineConfig({
	worker: {
		name: 'kittylol',
		compatibilityDate: '2026-11-16',
		compatibilityFlags: ['no_nodejs_compat', 'no_nodejs_compat_v2'],
		entrypoint: 'src/index.ts',
		observability: {
			enabled: true,
			redactQueryString: true,
			logs: {
				invocationLogs: false,
			},
		},
	},
});
