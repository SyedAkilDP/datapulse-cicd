const dataset = document.getElementById("dataset");
const fileInput = document.getElementById("file-input");
const message = document.getElementById("message");
const validateBtn = document.getElementById("validate-btn");

const sampleData = [
	{ id: 1, name: "Akil", department: "Engineering" },
	{ id: 2, name: "John", department: "Analytics" },
	{ id: 2, name: "John", department: "Analytics" },
	{ id: 3, name: null, department: "Finance" },
	{ id: 4, name: "David", department: "Engineering" }
];

// Application health check
async function checkHealth() {
	const health = document.getElementById("health");

	try {
		const response = await fetch("/health");
		const result = await response.json();

		if (!response.ok || result.status !== "healthy") {
			throw new Error("Service unavailable");
		}

		health.textContent = "● System healthy";
		health.className = "health online";
	} catch {
		health.textContent = "● System offline";
		health.className = "health offline";
	}
}

// Display status messages
function showMessage(text, error = false) {
	message.textContent = text;
	message.style.color = error ? "#f87171" : "#34d399";
}

// Update dashboard metrics
function updateMetrics(result) {
	document.getElementById("total").textContent =
		result.total_records;
	document.getElementById("valid").textContent =
		result.valid_records;
	document.getElementById("duplicates").textContent =
		result.duplicate_records;
	document.getElementById("nulls").textContent =
		result.null_records;

	const score = result.total_records > 0
		? (result.valid_records / result.total_records) * 100
		: 0;

	document.getElementById("score").textContent =
		result.total_records > 0 ? `${score.toFixed(1)}%` : "—";
	document.getElementById("progress-bar").style.width = `${score}%`;
}

// Send dataset to Flask API
async function validateDataset() {
	validateBtn.disabled = true;
	showMessage("Validating dataset...");

	try {
		const records = JSON.parse(dataset.value);

		if (!Array.isArray(records)) {
			throw new Error("Dataset must be a JSON array.");
		}

		const response = await fetch("/validate", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(records)
		});
		const result = await response.json();

		if (!response.ok) {
			throw new Error(result.error || "Validation failed.");
		}

		updateMetrics(result);
		showMessage("Dataset validation completed successfully.");
	} catch (error) {
		showMessage(error.message, true);
	} finally {
		validateBtn.disabled = false;
	}
}

// Parse CSV, including quoted values
function parseCSV(text) {
	const rows = [];
	let row = [];
	let value = "";
	let quoted = false;

	text = text.replace(/^\uFEFF/, "");

	for (let i = 0; i < text.length; i++) {
		const char = text[i];

		if (char === '"') {
			if (quoted && text[i + 1] === '"') {
				value += '"';
				i++;
			} else {
				quoted = !quoted;
			}
		} else if (char === "," && !quoted) {
			row.push(value);
			value = "";
		} else if ((char === "\n" || char === "\r") && !quoted) {
			if (char === "\r" && text[i + 1] === "\n") i++;
			row.push(value);

			if (row.some(field => field !== "") || row.length > 1) {
				rows.push(row);
			}

			row = [];
			value = "";
		} else {
			value += char;
		}
	}

	if (quoted) {
		throw new Error("Invalid CSV: unclosed quoted field.");
	}

	if (value !== "" || row.length > 0) {
		row.push(value);
		rows.push(row);
	}

	if (rows.length === 0) {
		throw new Error("CSV file is empty.");
	}

	const headers = rows.shift().map(header => header.trim());
	if (headers.some(header => !header) || new Set(headers).size !== headers.length) {
		throw new Error("CSV headers must be unique and non-empty.");
	}

	return rows.map((fields, index) => {
		if (fields.length !== headers.length) {
			throw new Error(`Invalid column count in data row ${index + 1}.`);
		}

		return Object.fromEntries(headers.map((header, i) => [
			header,
			fields[i].trim() === "" ? null : fields[i]
		]));
	});
}

// Handle CSV and JSON uploads
fileInput.addEventListener("change", async () => {
	const file = fileInput.files[0];
	if (!file) return;

	try {
		if (file.size > 5 * 1024 * 1024) {
			throw new Error("Maximum file size is 5 MB.");
		}

		const text = await file.text();
		const name = file.name.toLowerCase();
		let records;

		if (name.endsWith(".json")) {
			records = JSON.parse(text);
		} else if (name.endsWith(".csv")) {
			records = parseCSV(text);
		} else {
			throw new Error("Unsupported file format.");
		}

		if (!Array.isArray(records)) {
			throw new Error("Dataset must be an array of records.");
		}

		dataset.value = JSON.stringify(records, null, 2);
		showMessage(`${file.name} loaded successfully.`);
	} catch (error) {
		showMessage(error.message, true);
	}
});

// Load sample dataset
document.getElementById("sample-btn").addEventListener("click", () => {
	fileInput.value = "";
	dataset.value = JSON.stringify(sampleData, null, 2);
	showMessage("Sample dataset loaded.");
});

// Clear dashboard
document.getElementById("clear-btn").addEventListener("click", () => {
	dataset.value = "";
	fileInput.value = "";
	message.textContent = "";

	updateMetrics({
		total_records: 0,
		valid_records: 0,
		duplicate_records: 0,
		null_records: 0
	});
});

validateBtn.addEventListener("click", validateDataset);

checkHealth();
setInterval(checkHealth, 30000);
