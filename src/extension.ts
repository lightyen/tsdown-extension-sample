import * as vscode from "vscode"
import data from "./data.yaml"
import { add } from "./math"

export function activate(context: vscode.ExtensionContext) {
	console.log('Congratulations, your extension "xxx-sample" is now active!')

	const disposable = vscode.commands.registerCommand("xxx-sample.hello-sample", () => {
		vscode.window.showInformationMessage(`41 + 1 = ${add(41, 1)} ${data.text}`)
	})

	context.subscriptions.push(disposable)
}

export function deactivate() {}
