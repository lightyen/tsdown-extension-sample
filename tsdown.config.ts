import yaml from "unplugin-yaml/rolldown"
import { defineConfig } from "tsdown"

export default defineConfig([
	{
		entry: ["src/extension.ts"],
		format: ["cjs"],
		outExtensions({ format }) {
			if (format === "cjs") {
				return {
					js: ".js",
					dts: ".d.ts",
				}
			}
		},
		deps: {
			neverBundle: ["vscode"],
		},
		plugins: [
			yaml(),
			// {
			// 	name: "problem-matcher",
			// 	setup(build) {
			// 		build.onStart(() => {
			// 			console.log("[watch] build started")
			// 		})
			// 		build.onEnd(result => {
			// 			result.errors.forEach(({ text, location }) => {
			// 				console.error(`✘ [ERROR] ${text}`)
			// 				if (location) {
			// 					console.error(`    ${location.file}:${location.line}:${location.column}:`)
			// 				}
			// 			})
			// 			console.log("[watch] build finished")
			// 		})
			// 	},
			// },
		],
	},
])
