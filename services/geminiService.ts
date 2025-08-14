
import { GoogleGenAI, Chat } from "@google/genai";
import type { CartItem, Supplier } from './types';

// IMPORTANT: In a real application, you must NEVER expose the API key on the frontend.
// This is done here for demonstration purposes only.
// The key should be handled via a secure backend proxy.
// We assume process.env.API_KEY is configured in the build environment.
const API_KEY = process.env.API_KEY;

let ai: GoogleGenAI | null = null;
if (API_KEY) {
  ai = new GoogleGenAI({ apiKey: API_KEY });
} else {
  console.warn("Gemini API key not found. AI Chatbot will be disabled.");
}


let chat: Chat | null = null;

const initializeChat = (suppliers: Supplier[], cart: CartItem[]) => {
  if (!ai) return;

  const supplierContext = suppliers.map(s => 
    `${s.name} (Rating: ${s.rating}) serves pincodes [${s.pincodes.join(', ')}] and sells: ` + 
    s.brands.map(b => `${b.name} at ₹${b.price} (Stock: ${b.stock})`).join(', ')
  ).join('; ');

  const cartContext = cart.length > 0 
    ? `The user's current cart has: ${cart.map(item => `${item.quantity}x ${item.brand.name}`).join(', ')}.` 
    : "The user's cart is empty.";

  const systemInstruction = `You are Aqua, a friendly and helpful AI assistant for AquaDrop, a water can delivery service.
Your goal is to help users find the best water options, manage their orders, and understand subscriptions.
You must be concise and clear.
You cannot place orders for the user, but you can guide them.
Here is the current real-time data:
- Available Suppliers: ${supplierContext}
- User's Cart: ${cartContext}
- A 20-liter can is standard.
- Subscription plans are available for discounts and free delivery.
- A refundable deposit of ₹50 is charged per can.
Based on this context, answer the user's questions.`;

  chat = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction,
    },
  });
};

export const getAiResponse = async (
    message: string, 
    suppliers: Supplier[], 
    cart: CartItem[]
): Promise<string> => {
  if (!ai) {
    return "I am currently offline as my AI configuration is missing.";
  }

  if (!chat) {
    initializeChat(suppliers, cart);
  }
  
  // Re-initialize chat if context has changed significantly (e.g., cart state changes)
  // For this prototype, we'll re-init every time for simplicity, but a more advanced
  // implementation could track context changes.
  initializeChat(suppliers, cart);


  if(!chat) return "Error initializing AI chat.";

  try {
    const response = await chat.sendMessage({ message });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having a little trouble thinking right now. Please try again in a moment.";
  }
};
