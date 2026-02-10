import OpenAI from "openai";
import dotenv from "dotenv";
import { fibonacci, getPrimes, hcf, lcm } from "../services/math.service.js";
import { validateRequest } from "../utils/validation.js";

dotenv.config();

const EMAIL = process.env.OFFICIAL_EMAIL;

// OpenAI Client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

export const postBFHL = async (req, res) => {
  try {
    const validationError = validateRequest(req.body);

    if (validationError) {
      return res.status(400).json({
        is_success: false,
        official_email: EMAIL,
        message: validationError
      });
    }

    const key = Object.keys(req.body)[0];
    const value = req.body[key];

    let result;

    switch (key) {

      // ✅ Fibonacci
      case "fibonacci":
        if (!Number.isInteger(value) || value < 0) {
          return res.status(400).json({
            is_success: false,
            official_email: EMAIL,
            message: "Fibonacci requires positive integer"
          });
        }
        result = fibonacci(value);
        break;

      // ✅ Prime
      case "prime":
        if (!Array.isArray(value)) {
          return res.status(400).json({
            is_success: false,
            official_email: EMAIL,
            message: "Prime expects integer array"
          });
        }
        result = getPrimes(value);
        break;

      // ✅ HCF
      case "hcf":
        if (!Array.isArray(value) || value.length === 0) {
          return res.status(400).json({
            is_success: false,
            official_email: EMAIL,
            message: "HCF expects non-empty integer array"
          });
        }
        result = hcf(value);
        break;

      // ✅ LCM
      case "lcm":
        if (!Array.isArray(value) || value.length === 0) {
          return res.status(400).json({
            is_success: false,
            official_email: EMAIL,
            message: "LCM expects non-empty integer array"
          });
        }
        result = lcm(value);
        break;

      // ✅ AI — OpenAI Integration
      case "AI":
        if (typeof value !== "string" || value.trim() === "") {
          return res.status(400).json({
            is_success: false,
            official_email: EMAIL,
            message: "AI expects question string"
          });
        }

        try {
          const aiResponse = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
              {
                role: "user",
                content: `${value} (Answer in one word only)`
              }
            ]
          });

          let aiText = aiResponse.choices[0].message.content;

          // Single word output requirement
          result = aiText.trim().split(" ")[0];

        } catch (aiError) {
          console.error("OpenAI Error:", aiError.message);

          return res.status(500).json({
            is_success: false,
            official_email: EMAIL,
            message: "AI service failed"
          });
        }

        break;
    }

    return res.status(200).json({
      is_success: true,
      official_email: EMAIL,
      data: result
    });

  } catch (error) {
    return res.status(500).json({
      is_success: false,
      official_email: EMAIL,
      message: "Internal Server Error"
    });
  }
};

// ✅ Health API
export const healthCheck = (req, res) => {
  return res.status(200).json({
    is_success: true,
    official_email: EMAIL
  });
};
