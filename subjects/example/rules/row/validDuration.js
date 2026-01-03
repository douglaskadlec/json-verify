const rule = {
	name: 'validDuration',
	check(index, record) {
		try {
			if (!record.duration) {
				return [{
					rule: rule.name,
					message: 'Missing required field (duration)',
					row: index + 1,
					id: record.id
				}]
			}
			if (typeof record.duration != 'string') {
				return [{
					rule: rule.name,
					message: 'Invalid data type (expected string)',
					row: index + 1,
					id: record.id
				}]
			}
			if (!/^[0-5][0-9]:[0-5][0-9]$/.test(record.duration)) {
				return [{
					rule: rule.name,
					message: 'Invalid format (expected MM:SS)',
					row: index + 1,
					id: record.id
				}]
			}
			return null
		}
		catch (err) {
			return [{
				rule: rule.name,
				message: err.message,
				row: index + 1,
				id: record.id
			}]
		}
	}
}

export default rule