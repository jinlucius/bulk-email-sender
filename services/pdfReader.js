const fs = require("fs");

const pdf = require("pdf-parse");

async function readPDF(filePath) {

  // Read uploaded PDF file
  const dataBuffer =
    fs.readFileSync(filePath);

  // Parse PDF content
  const data =
    await pdf(dataBuffer);

  // Return extracted text
  return data.text;
}

module.exports = readPDF;