const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function generateReply(emailText) {

  try {

    const model = genAI.getGenerativeModel({
      model: "gemini-2.0-flash",
    });

  const prompt = `
Reply professionally to this HR email.

Email:
${emailText}

Keep the response short and professional.
`;
    const result = await model.generateContent(prompt);

    const response = result.response.text();

    return response;

  } catch (error) {

console.log(error.message);
    return "Error generating reply";
  }
}

module.exports = generateReply;