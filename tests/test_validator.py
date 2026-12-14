from app.validator import validate_data


def test_valid_records():
    records = [
        {"id": 1, "name": "Arun"},
        {"id": 2, "name": "Priya"}
    ]

    result = validate_data(records)

    assert result["total_records"] == 2
    assert result["valid_records"] == 2
    assert result["duplicate_records"] == 0
    assert result["null_records"] == 0


def test_duplicate_records():
    records = [
        {"id": 1, "name": "Arun"},
        {"id": 1, "name": "Arun"}
    ]

    result = validate_data(records)

    assert result["duplicate_records"] == 1
    assert result["valid_records"] == 1


def test_null_records():
    records = [
        {"id": 1, "name": None}
    ]

    result = validate_data(records)

    assert result["null_records"] == 1
    assert result["valid_records"] == 0


def test_empty_dataset():
    result = validate_data([])

    assert result == {
        "total_records": 0,
        "valid_records": 0,
        "duplicate_records": 0,
        "null_records": 0
    }
