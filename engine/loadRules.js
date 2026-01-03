/**
 * Rule contract
 * -------------
 *
 * A rule must export a default object with the following shape:
 *
 * {
 *   name: string,
 *   check: Function
 * }
 *
 * Row rule:
 *   check(index: number, record: object)
 *     → Array<Issue> | null | Promise<Array<Issue> | null>
 *
 * Collection rule:
 *   check(allRecords: object[])
 *     → Array<Issue> | null | Promise<Array<Issue> | null>
 *
 * Notes:
 * - Rules may be synchronous or asynchronous
 * - Returning `null` indicates no issues
 * - Returning an array indicates validation failures
 * - Any other return value is considered invalid
 */

import { readdir } from 'fs/promises'
import { pathToFileURL } from 'url'
import path from 'path'

export async function loadRules(dir) {
	let allFiles = undefined

	try {
		allFiles = await readdir(dir)
	}
	catch (err) {
		throw new Error(`Failed to read rules directory "${dir}". ${err.message}`)
	}

	const jsFiles = allFiles.filter(file => file.endsWith('.js'))

	const promises = jsFiles.map(async file => {
		try {
			const url = pathToFileURL(path.join(dir, file))
			const mod = await import(url)
			const rule = mod.default
			if (rule && typeof rule.name === 'string' && typeof rule.check === 'function') {
				return rule
			}
			throw new Error(`Invalid rule export in "${file}": Rule must export a default object with a "name" (string) and "check" (function).`)
		}
		catch (err) {
			throw new Error(`Failed to load rule "${file}". ${err.message}`)
		}
	})

	const rules = await Promise.all(promises)
	return rules.filter(Boolean)
}