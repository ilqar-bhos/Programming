const fs = require("fs/promises");

class FileError extends Error {
  constructor(file, message) {
    super(message);
    this.name = "FileError";
    this.file = file;
  }
}

async function readGrades(file) {
  try {
    const text = await fs.readFile(file, "utf8");
    return JSON.parse(text);
  } catch (err) {
    if (err.code === "ENOENT") {
      throw new FileError(file, `File not found: ${file}`);
    }
    throw err;
  }
}

async function main() {
  try {
    const grades = await readGrades("grades.json");
    let sum = 0;
    for (const g of grades) {
      sum += g;
    }
    const avg = sum / grades.length;
    console.log("Average:", avg);
  } catch (err) {
    console.log("Error:", err.message);
  }
}

main();