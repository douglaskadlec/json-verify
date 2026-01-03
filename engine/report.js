export function report(issues) {
	if (issues.length === 0) {
		console.log('Validation passed! No issues found.')
		return
	}
	console.table(issues)
}