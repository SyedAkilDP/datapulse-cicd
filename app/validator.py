import json


def validate_data(records):
	seen = set()
	duplicate_records = 0
	null_records = 0
	valid_records = 0

	for record in records:
		record_key = json.dumps(record, sort_keys=True)

		is_duplicate = record_key in seen
		has_null = any(
			value is None for value in record.values()
		)

		if is_duplicate:
			duplicate_records += 1

		if has_null:
			null_records += 1

		if not is_duplicate and not has_null:
			valid_records += 1

		seen.add(record_key)

	return {
		"total_records": len(records),
		"valid_records": valid_records,
		"duplicate_records": duplicate_records,
		"null_records": null_records
	}
