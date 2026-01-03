import { readFile } from 'fs/promises'

export async function loadData(filePath) {
	try {
		const contents = await readFile(filePath, 'utf-8')
		return JSON.parse(contents)
	}
	catch (err) {
		if (err instanceof SyntaxError) {
			throw new Error(`Malformed JSON in "${filePath}". ${err.message}`)
		}
		throw new Error(`Failed to load data from "${filePath}". ${err.message}`)
	}
}