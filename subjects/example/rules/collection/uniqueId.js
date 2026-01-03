const rule = {
	name: 'uniqueId',
	check(allRecords) {
		try {
			const seen = new Set()
			const issues = []
			allRecords.forEach((record, i) => {
				if (seen.has(record.id)) {
					issues.push({
						rule: rule.name,
						message: 'Duplicate id',
						row: i + 1,
						id: record.id
					})
				}
				else {
					seen.add(record.id)
				}
			})
			return issues.length ? issues : null
		}
		catch (err) {
			return [{
				rule: rule.name,
				message: err.message,
				row: 'COLLECTION'
			}]
		}
	}
}

export default rule