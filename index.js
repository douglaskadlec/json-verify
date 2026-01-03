#!/usr/bin/env node

import { fileURLToPath } from 'url'
import path from 'path'
import { existsSync } from 'fs'
import { loadData } from './engine/loadData.js'
import { loadRules } from './engine/loadRules.js'
import { verify } from './engine/verify.js'
import { report } from './engine/report.js'

try {
	const __filename = fileURLToPath(import.meta.url)
	const __dirname = path.dirname(__filename)

	const subject = process.argv[2]?.trim()

	if (!subject) {
		throw new Error('Please provide a subject name (i.e., node index.js <subject>).')
	}

	const basePath = path.resolve(__dirname, 'subjects', subject)
	const paths = {
		data: path.join(basePath, 'data', 'data.json'),
		row: path.join(basePath, 'rules', 'row'),
		collection: path.join(basePath, 'rules', 'collection'),
	}

	for (const value of Object.values(paths)) {
		if (!existsSync(value)) {
			throw new Error(`A critical path is missing: ${value}`)
		}
	}

	const [allRecords, rowRules, collectionRules] = await Promise.all([
		loadData(paths.data),
		loadRules(paths.row),
		loadRules(paths.collection)
	])

	if (rowRules.length === 0 && collectionRules.length === 0) {
		throw new Error(`Subject "${subject}" has no rules defined.`)
	}

	const issues = await verify(allRecords, rowRules, collectionRules)
	report(issues)

	process.exit(issues.length > 0 ? 1 : 0)
}
catch (err) {
	console.error(err)
	process.exit(1)
}