function extractEmails(text) {

  const emailRegex =
    /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;

  const emails =
    text.match(emailRegex);

  // If no emails found
  if (!emails) {
    return [];
  }

  // Remove duplicates
  return [...new Set(emails)];
}

module.exports = extractEmails;