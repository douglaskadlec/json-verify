export async function verify(allRecords, rowRules, collectionRules) {
	const issues = []

	for (const [index, record] of allRecords.entries()) {
		for (const rule of rowRules) {
			const result = await rule.check(index, record)
			if (Array.isArray(result)) {
				issues.push(...result)
			}
			else if (result === null) {
				continue
			}
			else {
				throw new Error(`Expected rule "${rule.name}" to return Array or null (sync or async).`)
			}
		}
	}

	for (const rule of collectionRules) {
		const result = await rule.check(allRecords)
		if (Array.isArray(result)) {
			issues.push(...result)
		}
		else if (result === null) {
			continue
		}
		else {
			throw new Error(`Expected rule "${rule.name}" to return Array or null (sync or async).`)
		}
	}

	return issues
}