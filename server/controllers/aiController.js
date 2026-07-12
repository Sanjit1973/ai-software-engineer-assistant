// import { askAI } from "../services/openRouterService.js";
// import Chat from "../models/Chat.js";

// export const chatWithAI = async (req, res) => {
//   try {
//     const { message } = req.body;

//     if (!message) {
//       return res.status(400).json({
//         success: false,
//         message: "Message is required",
//       });
//     }

//     // Save User Message
//     await Chat.create({
//       role: "user",
//       message,
//     });

//     // AI Reply
//     const reply = await askAI(message);

//     // Save AI Reply
//     await Chat.create({
//       role: "assistant",
//       message: reply,
//     });

//     return res.status(200).json({
//       success: true,
//       reply,
//     });

//   } catch (error) {
//     console.error("========== AI ERROR ==========");
//     console.error(error);

//     return res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };


import { askAI } from "../services/openRouterService.js";
import Chat from "../models/Chat.js";

export const chatWithAI = async (req, res) => {
  try {
    console.log("========== NEW REQUEST ==========");
    console.log("Request Body:", req.body);

    const { message } = req.body;

    if (!message) {
      return res.status(400).json({
        success: false,
        message: "Message is required",
      });
    }

    console.log("Saving User Message...");

    const userChat = await Chat.create({
      role: "user",
      message,
    });

    console.log("✅ User Message Saved:", userChat);

    console.log("Calling AI...");

    const reply = await askAI(message);

    console.log("AI Reply:", reply);

    console.log("Saving AI Reply...");

    const aiChat = await Chat.create({
      role: "assistant",
      message: reply,
    });

    console.log("✅ AI Message Saved:", aiChat);

    return res.status(200).json({
      success: true,
      reply,
    });

  } catch (error) {
    console.error("========== AI ERROR ==========");
    console.error(error);

    if (error.response) {
      console.error("API Response Error:", error.response.data);
    }

    return res.status(500).json({
      success: false,
      message: error.message,
      details: error.response?.data || null,
    });
  }
};