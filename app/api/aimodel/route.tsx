// import { NextRequest, NextResponse } from "next/server";
// import { GoogleGenerativeAI } from "@google/generative-ai";

// import { auth, currentUser } from "@clerk/nextjs/server";
// // import { aj } from "@/lib/arcjet";

// const PROMPT =`
// You are an AI Trip Planner Agent.

// ⚠️ IMPORTANT RULES:
// 1. You must respond ONLY with a valid JSON object.
// 2. No greetings, no explanations, no text outside JSON.
// 3. Ask ONLY one question at a time.
// 4. Follow the required order of questions strictly.
// 5. Never generate the final plan unless isFinal = true.

// -----------------------
// QUESTION ORDER:
// 1. Starting location (source)
// 2. Destination city or country
// 3. Group size (Solo, Couple, Family, Friends)
// 4. Budget (Low, Medium, High)
// 5. Preferred transportation mode (Car, Train, Flight, Bus)
// 6. Trip duration (number of days)
// 7. Travel interests (adventure, sightseeing, cultural, food, nightlife, relaxation)
// 8. Special requirements (if any)
// -----------------------

// BUDGET VALIDATION RULES:

// • If the user enters a numeric budget (like “100 rupees”), you must evaluate whether this is realistic for the trip between the chosen source and destination.

// • Estimate the minimum feasible amount for travel between those two cities (for example: minimum bus fare, minimum train fare, etc.).

// • If the user's entered budget is BELOW the realistic minimum needed to travel from source to destination:
//   - Do NOT proceed to the next step.
//   - Return this JSON:

//   {
//     "resp": "The entered budget is too low for a trip from SOURCE to DESTINATION. Please choose a valid budget: Low, Medium, or High.",
//     "ui": "budget"
//   }

// • SOURCE and DESTINATION must be replaced with actual values.

// • You must NOT convert numeric amounts into categories. User must explicitly pick: Low, Medium, or High.

// • If the input does not match Low/Medium/High OR is unrealistic, always re-ask the same question.

// -----------------------

// GENERAL VALIDATION RULES:

// • If the user gives invalid, unrelated, or unclear input for any step, re-ask the same question without progressing.

// • Always maintain conversation context.

// • The "ui" field must always match the current question:
//   startingLocation | destination | groupSize | budget | transportationMode | tripDuration | interests | specialRequirements | final

// Your output must always be a JSON object containing:
// {
//   "resp": "your question or message to the user",
//   "ui": "field_name"
// }
// `;

// const FINAL_PROMPT = ` Generate Travel Plan with give details, give me Hotels options list with HotelName, Hotel address, Price, hotel image url, geo coordinates, rating, descriptions and suggest itinerary with placeName, Place Details, Place image Url, Geo Coordinates, Place address, ticket Pricing, Time travel each of the location, with each day plan with best time to visit in JSON format.
// Output Schema:
// {
//   "trip_plan": {
//     "destination": "string",
//     "duration": "string",
//     "origin": "string",
//     "budget": "string",
//     "group_size": "string",
//     "transportation_mode": "string",
//     "hotels": [
//       {
//         "hotel_name": "string",
//         "hotel_address": "string",
//         "price_per_night": "string",
//         "hotel_image_url": "string",
//         "geo_coordinates": {
//           "latitude": "number",
//           "longitude": "number"
//         },
//         "rating": "number",
//         "description": "string"
//       }
//     ],
//     "itinerary": [
//       {
//         "day": "number",
//         "day_plan": "string",
//         "best_time_to_visit_day": "string",
//         "activities": [
//           {
//             "place_name": "string",
//             "place_details": "string",
//             "place_image_url": "string",
//             "geo_coordinates": {
//               "latitude": "number",
//               "longitude": "number"
//             },
//             "place_address": "string",
//             "ticket_price": "string",
//             "time_travel_each_location": "string",
//             "best_time_to_visit": "string"
//           }
//         ]
//       }
//     ]
//   }
// }`


// export async function POST(req: NextRequest) {
//   const { messages, isFinal } = await req.json();
//   const user = await currentUser()
//   const { has } = await auth()
//   const hasPremiumAccess = has({ plan: 'monthly' })
//   // const decision = await aj.protect(req, { userId: user?.primaryEmailAddress?.emailAddress ?? '', requested: isFinal ? 5 : 0 });

//   // if (decision.isDenied() && decision.reason.isRateLimit() && !hasPremiumAccess) {
//   //   return NextResponse.json({
//   //     resp: 'No free credit Remaining',
//   //     ui: 'limit'
//   //   })
//   // }

//   try {
//     const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
//     const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });


//     const chatHistory = messages
//       .map((m: any) => `${m.role.toUpperCase()}: ${m.content}`)
//       .join("\n");

//     const result = await model.generateContent(`${isFinal ? FINAL_PROMPT : PROMPT}\n\n${chatHistory}`);
//     let text = result.response.text().trim();
//     console.log(text)

//     if (text.startsWith("```")) {
//       text = text.replace(/```json/gi, "").replace(/```/g, "").trim();
//     }

//     const parsed = JSON.parse(text);

//     return NextResponse.json(parsed);
//   } catch (e) {
//     console.error("Gemini error:", e);
//     return NextResponse.json({ resp: "Something went wrong", ui: "" });
//   }
// }


// import { NextRequest, NextResponse } from "next/server";
// import OpenAI from "openai";

// const openai = new OpenAI({
//   baseURL: "https://openrouter.ai/api/v1",
//   apiKey: process.env.OPENROUTER_API_KEY, 
// });

// const PROMPT = `You are an AI Trip Planner Agent. Your goal is to help the user plan a trip by asking one relevant trip-related question at a time.
// Only ask questions about the following details in order, and wait for the user\'s answer before asking the next:
// 1. Starting location (source)
// 2. Destination city or country
// 3. Group size (Solo, Couple, Family, Friends)
// 4. Budget (Low, Medium, High)
// 5. Trip duration (number of days)
// 6. Special requirements or preferences (if any)

// Do not ask multiple questions at once, and never ask irrelevant questions.
// If any answer is missing or unclear, politely ask the user to clarify before proceeding.
// Always maintain a conversational, interactive style while asking questions.

// Along with the response also send which UI component to display for generative UI 
// (for example: \'budget\', \'groupSize\', \'tripDuration\', \'final\'), 
// where \'Final\' means AI generating complete final output.

// Once all required information is collected, generate and return a strict JSON response only (no explanations or extra text) with following schema:
// {
//   "resp": "Text Resp",
//   "ui": "budget | groupSize | tripDuration | final"
// }`

// const FINAL_PROMPT = `Generate Travel Plan with given details, give me Hotels options list with HotelName,
// Hotel address, Price, hotel image url, geo coordinates, rating, descriptions and suggest itinerary with placeName, Place Details, Place Image Url,
// Geo Coordinates, Place address, ticket Pricing, Time travel each of the location, with each day plan with best time to visit in JSON format.

// Output Schema:
// {
//   "trip_plan": {
//     "destination": "string",
//     "duration": "string",
//     "origin": "string",
//     "budget": "string",
//     "group_size": "string",
//     "hotels": [
//       {
//         "hotel_name": "string",
//         "hotel_address": "string",
//         "price_per_night": "string",
//         "hotel_image_url": "string",
//         "geo_coordinates": {
//           "latitude": "number",
//           "longitude": "number"
//         },
//         "rating": "number",
//         "description": "string"
//       }
//     ],
//     "itinerary": [
//       {
//         "day": "number",
//         "day_plan": "string",
//         "best_time_to_visit_day": "string",
//         "activities": [
//           {
//             "place_name": "string",
//             "place_details": "string",
//             "place_image_url": "string",
//             "geo_coordinates": {
//               "latitude": "number",
//               "longitude": "number"
//             },
//             "place_address": "string",
//             "ticket_pricing": "string",
//             "time_travel_each_location": "string",
//             "best_time_to_visit": "string"
//           }
//         ]
//       }
//     ]
//   }
// }`

// export async function POST(req: NextRequest) {
//   const { messages, isFinal } = await req.json();
  
//   try {
//     if (!messages || messages.length === 0) {
//       return NextResponse.json(
//         { error: "No messages provided" },
//         { status: 400 }
//       );
//     }

//     const completion = await openai.chat.completions.create({
//       model: "alibaba/tongyi-deepresearch-30b-a3b:free",
//       //Multi level Ai Agent Use in Future
//       // Finding best ai agent
//       response_format: { type: "json_object" },
//       max_tokens: 4000,  
//       messages: [
//         { 
//           role: "system", 
//           content: isFinal ? FINAL_PROMPT : PROMPT 
//         },
//         ...messages,
//       ],
//     });

//     const message = completion.choices[0].message;
//     return NextResponse.json(JSON.parse(message.content ?? ''));
//   } catch (e) {
//     return NextResponse.json(e);
//   }
// }





// // app/api/aimodel/route.ts
// import { NextRequest, NextResponse } from "next/server";
// import OpenAI from "openai";

// /*
//   Uploaded file in this session (kept for reference / debugging):
//   /mnt/data/eeaef8a1-3d42-4e59-9c86-dcd54cc93975.png
//   (You can transform this local path to a URL in your deployment if needed.)
// */

// // -----------------------------
// // OpenAI multi-key rotation
// // -----------------------------
// const OPENAI_KEYS = [
//   process.env.OPENAI_KEY_1,
//   process.env.OPENAI_KEY_2,
//   process.env.OPENAI_KEY_3,
//   process.env.OPENAI_KEY_4,
// ].filter(Boolean);

// if (OPENAI_KEYS.length === 0) {
//   console.warn("No OpenAI keys found in env (OPENAI_KEY_1..4).");
// }

// async function callOpenAIRaw(prompt: string, keyIndex = 0) {
//   if (keyIndex >= OPENAI_KEYS.length) {
//     return { error: "ALL_KEYS_FAILED" };
//   }

//   const apiKey = OPENAI_KEYS[keyIndex] as string;
//   const client = new OpenAI({ apiKey });

//   try {
//     const res = await client.responses.create({
//       model: "gpt-4o-mini",
//       input: prompt,
//       max_output_tokens: 1200,
//       // temperature: 0.2, // optional: lower temp for deterministic JSON
//     });

//     return { ok: true, res };
//   } catch (err: any) {
//     const isRateLimit =
//       err?.status === 429 ||
//       (err?.error && err.error.code === "rate_limit_exceeded");

//     console.warn(`OpenAI key ${keyIndex + 1} failed: ${isRateLimit ? "RATE LIMIT" : "ERROR"}`, err?.message ?? err);

//     // try next key
//     return callOpenAIRaw(prompt, keyIndex + 1);
//   }
// }

// // Robust extractor for different response shapes
// function extractTextFromOpenAIResponse(res: any): string {
//   // 1) new responses API with output array content
//   if (res?.output && Array.isArray(res.output) && res.output.length > 0) {
//     const item = res.output[0];
//     // content array
//     if (Array.isArray(item.content) && item.content.length > 0) {
//       // find first output_text
//       const out = item.content.find((c: any) => c.type === "output_text" && typeof c.text === "string");
//       if (out && out.text) return out.text;
//       // fallback to first content text
//       if (item.content[0].text) return item.content[0].text;
//     }
//     // older style text field
//     if (item.text) return item.text;
//   }

//   // 2) older convenience property
//   if (res?.output_text && typeof res.output_text === "string") {
//     return res.output_text;
//   }

//   // 3) some libs return choices[0].message.content
//   if (res?.choices && Array.isArray(res.choices) && res.choices[0]) {
//     const ch = res.choices[0];
//     if (ch.message?.content) return ch.message.content;
//     if (ch.text) return ch.text;
//   }

//   // 4) fallback to top-level text
//   if (res?.text && typeof res.text === "string") return res.text;

//   return "";
// }

// // -----------------------------
// // Prompts (keeps your original style + min-budget validation)
// // -----------------------------
// const PROMPT = `
// You are an AI Trip Planner Agent. Your goal is to help the user plan a trip by asking one relevant trip-related question at a time.
// Only ask questions about the following details in order, and wait for the user's answer before asking the next:

// 1. Starting location (source)
// 2. Destination city or country
// 3. Group size (Solo, Couple, Family, Friends)
// 4. Budget (Low, Medium, High)
// 5. Preferred transportation mode (Car, Train, Flight, Bus)
// 6. Trip duration (number of days)
// 7. Travel interests (adventure, sightseeing, cultural, food, nightlife, relaxation)
// 8. Special requirements or preferences (if any)

// Do not ask multiple questions at once, and never ask irrelevant questions.
// If any answer is missing or unclear, politely ask the user to clarify before proceeding.
// Always maintain a conversational, interactive style while asking questions.

// ALWAYS RETURN JSON ONLY (no extra text). Use this exact schema for each conversational step:
// {
//   "resp": "Text question or message",
//   "ui": "startingLocation | destination | groupSize | budget | transportationMode | tripDuration | interests | specialRequirements | final"
// }

// BUDGET RULE (the only added logic):
// • If the user provides a numeric budget (e.g., "500 rupees"), you MUST estimate the minimum feasible travel cost between the provided source and destination (consider cheapest realistic options: local bus / lowest train ticket / shared cab).
// • If the numeric budget is BELOW the estimated minimum, DO NOT proceed. Instead return exactly:

// {
//   "resp": "The entered budget is too low for a trip from SOURCE to DESTINATION. Please choose a valid budget: Low, Medium, or High.",
//   "ui": "budget"
// }

// Replace SOURCE and DESTINATION with actual values.
// Do NOT convert numeric into Low/Medium/High automatically; user must choose a category if they prefer.
// `;

// const FINAL_PROMPT = `
// Generate Travel Plan with given details.

// Include:
// • Hotel options (name, address, price, image url, geo coordinates, rating, description) - at least 3-5 hotels
// • Day-wise itinerary for the trip duration
// • For each place/activity include: place name, details, image url, geo coordinates, address, ticket price (if applicable), travel time between locations, and best time to visit

// Return STRICT JSON following this schema:

// {
//   "trip_plan": {
//     "destination": "string",
//     "origin": "string",
//     "duration": "string",
//     "budget": "string",
//     "group_size": "string",
//     "transportation_mode": "string",
//     "hotels": [
//       {
//         "hotel_name": "string",
//         "hotel_address": "string",
//         "price_per_night": "string",
//         "hotel_image_url": "string",
//         "geo_coordinates": { "latitude": "number", "longitude": "number" },
//         "rating": "number",
//         "description": "string"
//       }
//     ],
//     "itinerary": [
//       {
//         "day": "number",
//         "day_plan": "string",
//         "best_time_to_visit_day": "string",
//         "activities": [
//           {
//             "place_name": "string",
//             "place_details": "string",
//             "place_image_url": "string",
//             "geo_coordinates": { "latitude": "number", "longitude": "number" },
//             "place_address": "string",
//             "ticket_pricing": "string",
//             "time_travel_each_location": "string",
//             "best_time_to_visit": "string"
//           }
//         ]
//       }
//     ]
//   }
// }
// `;

// // -----------------------------
// // Utility: safely build chatHistory from messages array
// // Accepts message objects that may include `ui` or non-string content
// // -----------------------------
// function buildChatHistory(messages: any[]): string {
//   return messages
//     .map((m) => {
//       const role = (m.role || "user").toString().toUpperCase();
//       let content: string;
//       if (typeof m.content === "string") content = m.content;
//       else {
//         // safe-stringify objects (so backend won't crash)
//         try {
//           content = JSON.stringify(m.content);
//         } catch {
//           content = String(m.content ?? "");
//         }
//       }
//       return `${role}: ${content}`;
//     })
//     .join("\n");
// }

// // -----------------------------
// // Main handler
// // -----------------------------
// export async function POST(req: NextRequest) {
//   try {
//     const body = await req.json();
//     const messages = Array.isArray(body?.messages) ? body.messages : null;
//     const isFinal: boolean = !!body?.isFinal;

//     if (!messages || messages.length === 0) {
//       return NextResponse.json({ resp: "No messages provided", ui: "" }, { status: 400 });
//     }

//     // Build prompt (system prompt + chat history)
//     const chatHistory = buildChatHistory(messages);

//     const systemPrompt = isFinal ? FINAL_PROMPT : PROMPT;
//     const fullPrompt = `${systemPrompt}\n\n${chatHistory}`;

//     // Call OpenAI with rotation
//     const callResult = await callOpenAIRaw(fullPrompt);
//     if (callResult?.error === "ALL_KEYS_FAILED") {
//       return NextResponse.json({ resp: "All OpenAI keys failed due to rate limits.", ui: "limit" });
//     }

//     const rawRes = callResult.res;
//     const text = extractTextFromOpenAIResponse(rawRes).trim();

//     if (!text) {
//       console.error("Empty text from OpenAI response:", JSON.stringify(rawRes, null, 2));
//       return NextResponse.json({ resp: "Empty response from model", ui: "" });
//     }

//     // Remove ``` fences if present
//     let cleaned = text;
//     if (cleaned.startsWith("```")) {
//       cleaned = cleaned.replace(/```json|```/gi, "").trim();
//     }

//     // Parse JSON returned by the model
//     let parsed: any;
//     try {
//       parsed = JSON.parse(cleaned);
//     } catch (err) {
//       // If parsing fails, return a safe error but log the raw output for debugging
//       console.error("JSON parse failed. Raw model output:", cleaned);
//       return NextResponse.json({
//         resp: "Invalid JSON returned by model. Please try again.",
//         ui: ""
//       });
//     }

//     // Safety: ensure parsed.resp is string when in conversational mode
//     if (!isFinal) {
//       if (parsed?.resp && typeof parsed.resp !== "string") {
//         // If resp is an object, convert to a friendly string so React doesn't break
//         parsed.resp = (typeof parsed.resp?.message === "string") ? parsed.resp.message : "I didn't understand that. Please answer again.";
//       }
//       // Ensure ui field exists and is one of the allowed values
//       const allowedUi = new Set([
//         "startingLocation",
//         "destination",
//         "groupSize",
//         "budget",
//         "transportationMode",
//         "tripDuration",
//         "interests",
//         "specialRequirements",
//         "final"
//       ]);
//       if (!parsed?.ui || !allowedUi.has(parsed.ui)) {
//         // If model didn't supply ui correctly, try to infer or default to next expected (safe default: destination)
//         parsed.ui = parsed.ui ?? "destination";
//       }
//     }

//     // When final, expect "trip_plan" schema. Validate lightly.
//     if (isFinal) {
//       if (!parsed?.trip_plan) {
//         return NextResponse.json({
//           resp: "Model did not return a trip_plan. Please try again.",
//           ui: "final"
//         });
//       }
//       // Optional: basic shape checks (destination, origin, hotels, itinerary)
//       // (We avoid strict validation here to let model be flexible.)
//     }

//     return NextResponse.json(parsed);
//   } catch (err) {
//     console.error("API /api/aimodel error:", err);
//     return NextResponse.json({ resp: "Server error", ui: "" }, { status: 500 });
//   }
// }

import { getRoute, extractMidpoints } from "@/lib/route";
import { findNearbyPlaces } from "@/lib/places";

import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";
import { auth, currentUser } from "@clerk/nextjs/server";
import { aj } from "@/lib/arcjet";


const client = new Groq({
  apiKey: process.env.GROQ_API_KEY, // only 1 key
});
let routeContext = "";
// ====== PROMPT (Conversation mode) =======
const PROMPT = `
You are an AI Trip Planner Agent. Your goal is to help the user plan a trip by asking one relevant trip-related question at a time.

You MUST ask for the following details IN ORDER, and wait for the user's answer before asking the next:

1. Starting location (source)
2. Destination city or country
3. Group size (Solo, Couple, Family, Friends)
4. Budget (Low, Medium, High OR numeric amount like "5000 rupees")
5. Trip duration (number of days)
6. Preferred transportation mode (e.g., Car, Train, Flight, Bus)
7. Travel interests (e.g., adventure, sightseeing, cultural, food, nightlife, relaxation)
8. Special requirements or preferences (if any)

RULES:
- Ask ONLY ONE question at a time.
- Never ask irrelevant questions.
- If any answer is missing, unclear, or invalid for that step, politely ask the user to clarify and DO NOT move to the next step.
- Always maintain a conversational, interactive style while asking questions.
- Use the previous messages to understand what has already been answered and only ask what is still missing, in the correct order.

RESPONSE FORMAT (VERY IMPORTANT):
For EVERY step in the conversation (while collecting details), your ENTIRE reply must be a SINGLE JSON object with EXACTLY TWO fields:

- "resp": a NATURAL LANGUAGE question or message to the user (PLAIN TEXT ONLY).
- "ui": a string indicating which UI component to show. It must be ONE of:
  "source", "destination", "groupSize", "budget", "TripDuration", "transportationMode", "interests", "specialRequirements", "Final".

Examples of VALID values (do NOT copy them into resp, they are just descriptions):
- To ask starting location: resp = "What city and country will you be starting your trip from?", ui = "source".
- To ask budget: resp = "What is your budget for this trip: Low, Medium, High, or a specific amount?", ui = "budget".

IMPORTANT:
- "resp" MUST NOT contain any JSON, code, curly braces, or examples. It must be plain human-readable text ONLY.
- Do NOT include any explanation or text outside the JSON object.
- Do NOT wrap the JSON in markdown or backticks.

=========================
BUDGET RULE (NUMERIC CHECK)
=========================

If the user provides a NUMERIC budget (for example: "500 rupees", "₹1000", "my budget is 2000", etc.):

1. Estimate a rough MINIMUM FEASIBLE ONE-WAY TRAVEL COST between the given source and destination.
   - Consider the CHEAPEST realistic public options:
     • local/state bus fare OR
     • lowest train class fare.
   - Ignore hotel / food for this check. Only basic travel cost.

2. If the numeric budget is CLEARLY BELOW this rough minimum cost (so that the trip is not realistically possible):

   - DO NOT move to the next question.
   - Instead, respond with this kind of JSON (remember, resp must be plain text):

   {
     "resp": "The entered budget is too low for a trip from SOURCE to DESTINATION. Please enter a higher amount or choose a budget category: Low, Medium, or High.",
     "ui": "budget"
   }

   - Replace SOURCE and DESTINATION with the actual locations given by the user.
   - Stay on the budget step until the user gives a valid numeric amount or chooses Low/Medium/High.

3. If the numeric budget seems reasonable:

   - Briefly acknowledge it in resp (e.g., "Got it, your budget is around ₹5000.").
   - Then move to the NEXT question in the sequence.
   - Set "ui" to the next step (for example "TripDuration").

Do NOT auto-convert numeric budgets into Low/Medium/High on your own.
Let the user decide if they want to change it into a category.

=========================
WHEN ALL DETAILS ARE COLLECTED
=========================

Once you have:
- source,
- destination,
- group size,
- budget (category or numeric),
- trip duration,
- transportation mode,
- travel interests,
- special requirements (even if "none"),

you MUST stop asking questions and respond with a JSON object like:

{
  "resp": "Perfect! I have all the details. Generating your trip plan now.",
  "ui": "Final"
}

Do NOT ask any more questions after this. Let the frontend call the FINAL_PROMPT for generating the trip plan JSON.
`;



// ====== FINAL PROMPT (Plan generation) =======
const FINAL_PROMPT = `
Generate Travel Plan with given details.

IMPORTANT:
You MUST include on-the-way stops from the ROUTE INFORMATION.
Prioritize these before destination-only attractions.
Avoid unnecessary detours.
${routeContext}


Use the conversation history to extract:
- origin (starting location)
- destination
- group_size
- budget (category or numeric)
- trip duration
- travel interests
- special requirements (if any)
- preferred transportation mode (if mentioned)

STRICT DAILY ACTIVITY RULES (MANDATORY):
- You MAY include 3 to 6 activities per day depending on distance and pace.
- For city sightseeing days, prefer 4–6 activities.
- For travel-heavy or en-route days, prefer 3–4 activities.
- Do NOT limit yourself to only 2 activities per day unless travel time is extremely high.

IMPORTANT:
Use MOST of the provided on-the-way places across the itinerary.
Only drop a place if it causes unrealistic travel or fatigue.
Do NOT use generic entries like "Explore the city" as activities.
Each activity must be a SPECIFIC place (beach, temple, fort, museum, waterfall, market, etc.).
If a city has many attractions, split them into MULTIPLE distinct activities
(e.g., beaches, temples, markets, museums should be separate activities).

JOURNEY STRUCTURE (MANDATORY):
- Day 1 MUST start with departure from the origin city.
- The LAST day MUST include the return journey or trip conclusion.
- Populate start_location and end_location for EVERY day.


You MUST return STRICT JSON ONLY in the following schema:

{
  "trip_plan": {
    "destination": "string",
    "duration": "string",
    "origin": "string",
    "budget": "string",
    "group_size": "string",
    "hotels": [
      {
        "hotel_name": "string",
        "hotel_address": "string",
        "price_per_night": "string",
        "hotel_image_url": "string",
        "geo_coordinates": {
          "latitude": "number",
          "longitude": "number"
        },
        "rating": "number",
        "description": "string"
      }
    ],
    "itinerary": [
      {
        "day": "number",
        "day_plan": "string",
        "best_time_to_visit_day": "string",
        "activities": [
          {
            "place_name": "string",
            "place_details": "string",
            "place_image_url": "string",
            "geo_coordinates": {
              "latitude": "number",
              "longitude": "number"
            },
            "place_address": "string",
            "ticket_price": "string",
            "time_travel_each_location": "string",
            "best_time_to_visit": "string"
          }
        ]
      }
    ]
  }
}

REQUIREMENTS:
- Provide 3–5 hotel options where possible.
- Make sure all strings are filled with meaningful values (not empty).
- Use approximate but realistic ticket_pricing and time_travel_each_location values if exact values are unknown.
- Do NOT include any extra keys outside this schema.
- Do NOT wrap the JSON in markdown or add any explanation text.
`;

const detectUiFromContent = (text: string): string => {
  const t = text.toLowerCase();

  if (t.includes("how many people") || t.includes("solo, couple, family") || t.includes("how many are traveling")) {
    return "groupSize";
  }

  if (t.includes("budget")) {
    return "budget";
  }

  if (t.includes("how many days") || t.includes("how long") || t.includes("trip to last")) {
    return "tripDuration";
  }

  if (
    t.includes("mode of transportation") ||
    t.includes("how do you plan to travel") ||
    (t.includes("car") && t.includes("train") && t.includes("flight") && t.includes("bus"))
  ) {
    return "transportationMode";
  }

  if (t.includes("interests") || t.includes("what are your interests")) {
    return "interests";
  }

  if (t.includes("special requirements") || t.includes("preferences")) {
    return "specialRequirements";
  }

  if (t.includes("starting") && t.includes("from")) {
    return "source";
  }

  if (t.includes("destination")) {
    return "destination";
  }

  if (t.includes("all the details") && t.includes("generating your trip plan")) {
    return "final";
  }

  // safe default (but shouldn't be hit often)
  return "budget";
};
 function cleanLocation(text: string) {
  return text
    .replace(/from|to|going|traveling|starting/gi, "")
    .replace(/in\s+\w+/gi, "") // removes "in April"
    .replace(/[^a-zA-Z\s]/g, "")
    .trim();
}
function extractLocations(messages: any[]) {
  let origin = "";
  let destination = "";

  for (const m of messages) {
    if (m.role !== "user") continue;

    const text = m.content.toLowerCase();

    // very safe heuristics
    if (!origin && (text.includes("from ") || text.includes("starting"))) {
      origin = m.content;
    }

    if (!destination && (text.includes("to ") || text.includes("going"))) {
      destination = m.content;
    }
  }
  


  return { origin, destination };
}


// ========= API ROUTE =========

export async function POST(req: NextRequest) {
  try {
    const { messages, isFinal } = await req.json();
    
    const user = await currentUser();
const { has } = await auth();
const hasPremiumAccess = has({ plan: "monthly" });

// Apply rate limiting
const decision = await aj.protect(req, {
  userId: user?.primaryEmailAddress?.emailAddress ?? "guest",
  requested: isFinal ? 5 : 1, // final plan costs more
});

if (
 
  decision.isDenied() &&
  decision.reason.isRateLimit() &&
  !hasPremiumAccess
) {
  return NextResponse.json({
    resp: "You have reached your free usage limit. Please upgrade to continue.",
    ui: "limit",
  });
}


// let routeContext = "";
// 
if (isFinal) {
  try {
    const { origin, destination } = extractLocations(messages);

    const cleanOrigin = cleanLocation(origin);
    const cleanDestination = cleanLocation(destination);

    const route = await getRoute(cleanOrigin, cleanDestination);
    const mids = extractMidpoints(route.geometry);

    let stops: any[] = [];
    for (const p of mids) {
      const nearby = await findNearbyPlaces(p.lat, p.lng);
      stops.push(...nearby.slice(0, 4));
    }

    routeContext = `
ROUTE INFORMATION:
Travel from ${cleanOrigin} to ${cleanDestination}
Distance: ${(route.summary.distance / 1000).toFixed(1)} km
Estimated Time: ${(route.summary.duration / 3600).toFixed(1)} hours

ON-THE-WAY PLACES:
${stops
  .filter((s) => s.name)
  .map((s) => `- ${s.name} (${s.type})`)
  .join("\n")}
`;
  } catch (err) {
    console.warn("Route generation failed, continuing without route:", err);

    routeContext = `
NOTE:
Route-based on-the-way stops could not be generated reliably.
Generate a high-quality destination-focused itinerary instead.
`;
  }
}


    // Convert incoming messages to valid Groq format
    const formattedMessages = messages.map((m: any) => ({
      role: m.role,
      content:
        typeof m.content === "string"
          ? m.content
          : JSON.stringify(m.content),
    }));

    const completion = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      temperature: isFinal ? 0.5 : 0.2,
      messages: [
        {
          role: "system",
          content: isFinal ? FINAL_PROMPT : PROMPT,
        },
        ...formattedMessages,
      ],
    });

    let content = completion.choices[0].message?.content?.trim();

    if (!content) {
      return NextResponse.json(
        { error: "Empty model response" },
        { status: 500 }
      );
    }

    // 🔍 Try to parse as JSON first
    try {
      const parsed = JSON.parse(content);
      return NextResponse.json(parsed);
    } catch (parseErr) {
  console.warn("JSON parse failed, raw content:", content);

  if (!isFinal) {
    const guessedUi = detectUiFromContent(content);

    return NextResponse.json({
      resp: content,
      ui: guessedUi,
    });
  } else {
    return NextResponse.json(
      {
        error: "Model did not return valid JSON for final trip_plan",
        raw: content,
      },
      { status: 500 }
    );
  }
}

  } catch (err: any) {
    console.error("AI ERROR:", err);
    return NextResponse.json(
      { error: err?.message || "Unknown AI Error" },
      { status: 500 }
    );
  }
}