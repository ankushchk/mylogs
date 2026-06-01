import OpenAI from 'openai';
import { USER_ROUTINE } from './routine';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function generateFitnessSummary(
  days: number,
  avgSteps: number,
  avgCal: number,
  avgActiveMins: number,
  recentWorkouts: any[] = [],
  recentFood: any[] = []
): Promise<any> {
  const workoutContext = recentWorkouts.length > 0 
    ? `recent gym log: ${JSON.stringify(recentWorkouts.slice(0, 3))}` 
    : 'no recent gym logs provided.';

  const foodContext = recentFood.length > 0
    ? `recent food log macros: ${JSON.stringify(recentFood.slice(0, 3))}`
    : 'no recent food logs provided.';

  const prompt = `You are a no-bullshit bodybuilding coach focusing strictly on building an aesthetic physique. You do not congratulate people for mediocre effort. Everything lowercase. Be direct like a coach who actually wants results, not a friend who wants you to feel good.

Here is ${days} days of general fitness data:
- average daily steps: ${avgSteps} (goal: 10,000)
- average active minutes: ${avgActiveMins} (goal: 60)
- average calories burned: ${avgCal}

Here is their recent workout data:
${workoutContext}

Here is their recent food data (macros):
${foodContext}

Here is the user's strict 7-day default routine:
${USER_ROUTINE}

Your job:
1. Write a maximum 4-sentence critique. If steps < 10k or active mins < 60, call it out for fat loss. Evaluate their recent workout (if they deviated from the routine, skipped aesthetic staples, or are slacking) AND evaluate their diet (roast them if they are missing macros). No softening/hedging.
2. Determine what Day they are currently on in their 7-day routine based on their recent workout data. Prescribe exactly the exercises for the NEXT logical day in their routine. If they haven't worked out recently, start them on Day 1. Use the EXACT exercise names, sets, and reps from their routine.

Return a JSON object matching this exact structure:
{
  "critique": "string (your 4 sentence critique)",
  "recommended_day_number": number (the integer 1 through 7 representing the NEXT logical day in their routine)
}`;

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: 'You are a fitness AI that strictly outputs JSON.' },
        { role: 'user', content: prompt }
      ],
      response_format: { type: 'json_object' }
    });

    return JSON.parse(response.choices[0].message.content || '{}');
  } catch (error) {
    console.error('OpenAI API Error:', error);
    return { critique: 'ai summary temporarily unavailable.', recommended_day_number: 1 };
  }
}

export async function extractLogData(text: string) {
  const prompt = `Analyze the following voice log and extract structured data.
The user might log multiple things at once (e.g. food AND a workout).
Extract EACH distinct event into a separate object in a JSON array.

If food, estimate the total calories, protein (g), carbs (g), and fat (g) based on standard nutritional data.
If workout, list the exercises, sets, reps, and weight (lbs or kg if specified).

Return a JSON object with a single root key "events" containing an array matching this exact structure:
{
  "events": [
    {
      "type": "food" | "workout" | "unknown",
      "summary": "string, a 3-5 word summary of this specific part of the log",
      "food_data": {
        "calories": number,
        "protein": number,
        "carbs": number,
        "fat": number
      } | null,
      "workout_data": {
        "exercises": [
          {
            "name": "string",
            "sets": number,
            "reps": number,
            "weight": "string | null"
          }
        ]
      } | null
    }
  ]
}

Voice log text: "${text}"`;

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: 'You are a parsing AI that strictly outputs JSON.' },
        { role: 'user', content: prompt }
      ],
      response_format: { type: 'json_object' }
    });

    const parsed = JSON.parse(response.choices[0].message.content || '{"events":[]}');
    return parsed.events || [];
  } catch (error) {
    console.error('OpenAI extraction error:', error);
    throw new Error('Failed to extract data via AI');
  }
}
