// src/services/ai.js

const API_URL = "http://localhost:11434/api/generate";

const fetchAIResponse = async (prompt) => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ model: "mistral", prompt, stream: false }),
  });

  const data = await res.json();
  return data.response?.trim() || null;
};

// ──────────────── Prompt-Based Journal Generators ────────────────

export const getJournalPrompts = async (feeling) => {
  const prompt = `Generate 5–7 unique journaling prompts for someone feeling "${feeling}". Keep them introspective and concise. Return only the prompts as a list.`;

  const response = await fetchAIResponse(prompt);

  const prompts = response
    .split(/\n+/)
    .filter((line) => line.trim().length > 0)
    .map((line) => line.replace(/^\d+\.\s*/, "").trim());

  return prompts;
};

export const generateCustomPrompts = async (userInput, category = "general") => {
  const prompt = `
You are a mental health journaling assistant. A user wants help in the area of "${category}".
Based on the following input, generate 5 thoughtful, introspective journaling prompts under 25 words.

User's Input: "${userInput}"

Return only the list of prompts as plain text (numbered or bullet points).
`;

  const response = await fetchAIResponse(prompt);

  console.log("🧠 Raw AI Response:", response);

  if (!response) {
    return [];
  }

  const prompts = response
    .split(/\n+/) // Split on new lines
    .filter(line => line.trim().length > 0) // Ignore empty lines
    .map(line => line.replace(/^\d+\.\s*/, "").replace(/^[-*]\s*/, "").trim()); // Clean up numbers or dashes

  return prompts;
};

// ──────────────── PHQ-9, GAD-7, DASS-21 ────────────────
export const analyzeBigFive = async (responses) => {
  if (!Array.isArray(responses) || responses.length !== 50) {
    console.error("❌ Expected 50 responses for Big Five, got:", responses);
    return {
      type: "bigfive",
      scores: null,
      summary: "No valid score data available.",
      paragraph: "No insight available.",
    };
  }

  // Group questions into 5 traits (10 questions each)
  const traitScores = Array.from({ length: 5 }, (_, i) =>
    responses.slice(i * 10, i * 10 + 10).reduce((a, b) => a + b, 0) / 10
  );

  const [openness, conscientiousness, extraversion, agreeableness, neuroticism] = traitScores;

  const scores = {
    openness: openness.toFixed(1),
    conscientiousness: conscientiousness.toFixed(1),
    extraversion: extraversion.toFixed(1),
    agreeableness: agreeableness.toFixed(1),
    neuroticism: neuroticism.toFixed(1),
  };

  const prompt = `
You are a psychology assistant. A user took the Big Five Personality Test.

Trait order: Openness, Conscientiousness, Extraversion, Agreeableness, Neuroticism
Scores: ${traitScores.join(", ")}

Provide:
1. A warm, encouraging paragraph summarizing the user's overall personality.
2. A 1–2 sentence description for each trait based on its score.

Respond with structured JSON:
{
  "summary": "...",
  "paragraph": "...",
  "scores": {
    "openness": "...",
    "conscientiousness": "...",
    "extraversion": "...",
    "agreeableness": "...",
    "neuroticism": "..."
  }
}
`;

  const aiResponse = await fetchAIResponse(prompt);

  let summary = "Summary unavailable.";
  let paragraph = "No insight available.";
  let finalScores = scores;

  try {
    const parsed = JSON.parse(aiResponse);
    summary = parsed.summary || summary;
    paragraph = parsed.paragraph || paragraph;
    finalScores = parsed.scores || finalScores;
  } catch (e) {
    console.warn("⚠️ Failed to parse AI response as JSON:", aiResponse);
  }

  return {
    type: "bigfive",
    scores: finalScores,
    summary,
    paragraph,
  };
};

export const analyzePHQ9 = async (responses) => {
  const prompt = `
You are a compassionate mental health AI. A user completed the PHQ-9. Each item is 0–3. Here are their responses:
${responses.join(", ")}

Calculate the total, determine severity (Minimal, Mild, Moderate, etc.), summarize it gently, and recommend help if the score is 10+.

Respond as: { "score": number, "category": "Mild", "summary": "..." }
`;

  const raw = await fetchAIResponse(prompt);

  try {
    const jsonStart = raw.indexOf("{");
    const jsonStr = raw.slice(jsonStart);
    return { type: "phq9", ...JSON.parse(jsonStr) };
  } catch (err) {
    console.error("Failed to parse PHQ-9 AI response:", raw, err);
    return null;
  }
};

export const analyzeGAD7 = async (responses) => {
  const prompt = `
You are a compassionate mental health AI. A user completed the GAD-7 anxiety scale.

Scores range 0–21. Responses:
${responses.join(", ")}

Summarize the total, determine severity, write a brief explanation, and suggest support if 10+.

Respond as: { "score": number, "category": "Moderate", "summary": "..." }
`;

  const raw = await fetchAIResponse(prompt);

  try {
    const jsonStart = raw.indexOf("{");
    const jsonEnd = raw.indexOf("}") + 1; // 👈 find where JSON ends
    const jsonStr = raw.slice(jsonStart, jsonEnd); // 👈 slice from start to end
    return { type: "gad7", ...JSON.parse(jsonStr) };
  } catch (err) {
    console.error("Failed to parse GAD-7 AI response:", raw, err);
    return null;
  }
};

export const analyzeDASS21 = async (responses) => {
  const prompt = `
You are a compassionate mental health AI. A user completed the DASS-21 scale for Depression, Anxiety, and Stress.

Scores range:
- Depression: 0–21
- Anxiety: 0–21
- Stress: 0–21

Responses:
Depression: ${responses.depressionScore}
Anxiety: ${responses.anxietyScore}
Stress: ${responses.stressScore}

Summarize the total, determine severity, and write a brief explanation for each category (Depression, Anxiety, Stress). Return the response in the following JSON format:

{
  "depression": { "score": number, "category": "Minimal", "summary": "..." },
  "anxiety": { "score": number, "category": "Moderate", "summary": "..." },
  "stress": { "score": number, "category": "Severe", "summary": "..." }
}
`;

  const raw = await fetchAIResponse(prompt);

  try {
    // Remove any unwanted escape characters if necessary
    const jsonStart = raw.indexOf("{");
    const jsonStr = raw.slice(jsonStart);

    // Fix any extra escape characters or invalid tokens here before parsing
    const fixedStr = jsonStr.replace(/\\"/g, '"');  // Removes unnecessary escape characters

    return { type: "dass21", ...JSON.parse(fixedStr) };
  } catch (err) {
    console.error("Failed to parse DASS-21 AI response:", raw, err);
    return null;
  }
};

// ──────────────── Other Personality & Wellness Tests ────────────────

export const analyzeEnneagram = async (responses) => {
  const types = Array.from({ length: 9 }, (_, i) => ({
    type: i + 1,
    score: responses.slice(i * 6, i * 6 + 6).reduce((a, b) => a + b, 0),
  }));

  const sorted = types.sort((a, b) => b.score - a.score);
  const coreType = sorted[0].type;
  const wings = [sorted[1].type, sorted[2].type];

  const prompt = `
You are a helpful Enneagram AI. Core type: ${coreType}, wings: ${wings.join(", ")}.
Explain what that means, offer growth tips, and keep it encouraging.

Return only the paragraph.`;

  const response = await fetchAIResponse(prompt);

  return {
    type: "enneagram",
    coreType: `Type ${coreType}`,
    wings: wings.map(w => `Type ${w}`),
    insight: response || "Insight unavailable.",
  };
};

export const analyzeAttachmentStyle = async (responses) => {
  const styles = ["Secure", "Anxious", "Avoidant", "Fearful-Avoidant"];
  const scores = styles.map((type, i) => ({
    type,
    score: responses.slice(i * 9, i * 9 + 9).reduce((a, b) => a + b, 0),
  }));

  const sorted = [...scores].sort((a, b) => b.score - a.score);
  const core = sorted[0];
  const secondary = sorted[1];

  const prompt = `
You are a supportive AI. User’s attachment style: ${core.type}. Secondary: ${secondary.type}.
Explain how these styles affect their relationships. End with encouragement.

Respond only with the summary paragraph.
`;

  const response = await fetchAIResponse(prompt);

  return {
    type: "attachment",
    coreType: core.type,
    wings: [secondary.type],
    scoreDetails: scores,
    feedback: response || "No insight available.",
  };
};

export const analyzeCognitiveDistortion = async (responses) => {
  const categories = [
    "All-or-Nothing Thinking", "Overgeneralization", "Mental Filtering",
    "Discounting the Positive", "Jumping to Conclusions", "Catastrophizing",
    "Emotional Reasoning", "'Should' Statements", "Labeling and Mislabeling", "Personalization"
  ];

  const scores = categories.map((type, i) => ({
    type,
    score: responses.slice(i * 6, i * 6 + 6).reduce((a, b) => a + b, 0),
  }));

  const sorted = [...scores].sort((a, b) => b.score - a.score);
  const core = sorted[0];
  const secondary = sorted[1];

  const prompt = `
You are a compassionate mental health AI. The user has completed a Cognitive Distortion test. 
Their highest cognitive distortion is: ${core.type}, with a score of ${core.score}.
Their secondary distortion is: ${secondary.type}, with a score of ${secondary.score}.

Write a detailed, empathetic, and supportive summary explaining:
1. What their core distortion means emotionally and behaviorally
2. How the secondary distortion influences their thinking
3. What challenges may arise from these thought patterns
4. Personalized, actionable growth suggestions (e.g., journaling, CBT techniques)
5. Encourage them to explore these issues further, like using journaling tools or chatting with a mental health assistant

Respond only with a paragraph of feedback for the user.
`;

  const response = await fetchAIResponse(prompt);

  return {
    type: "cognitive-distortion",
    coreType: core.type,
    secondaryType: secondary.type,
    scores,
    feedback: response || "Insight unavailable.",
  };
};

export const analyzeSelfCompassion = async (responses) => {
  const reversed = responses.map((val, i) =>
    [1, 3, 5, 7, 9, 11].includes(i) ? 6 - val : val
  );

  const total = reversed.reduce((sum, val) => sum + val, 0);
  const meanScore = (total / 12).toFixed(2);

  const prompt = `
You are a compassionate mental health assistant.

A user completed the Self-Compassion Scale – Short Form. Their average score is ${meanScore}.

Interpret this:
1. Explain what the score says about their self-compassion.
2. Identify what this means for their emotional resilience.
3. Offer supportive CBT or journaling suggestions.
4. Encourage reflection and next steps (e.g., journaling, affirmations, or guided self-kindness).

Respond kindly, using “you” language.
`;

  const response = await fetchAIResponse(prompt);

  return {
    type: "selfcompassion",
    score: meanScore,
    feedback: response || "Insight unavailable.",
  };
};

export const analyzeValuesAssessment = async (responses) => {
  const domains = [
    "Family", "Friendships & Social Life", "Romantic Relationships", "Career & Work",
    "Education & Learning", "Health & Wellness", "Spirituality & Faith", "Personal Growth",
    "Community & Contribution", "Fun & Recreation"
  ];

  const scores = domains.map((domain, i) => {
    const start = i * 4;
    const total = responses.slice(start, start + 4).reduce((a, b) => a + b, 0);
    return { domain, score: total };
  });

  const sorted = [...scores].sort((a, b) => b.score - a.score);
  const top = sorted.slice(0, 3);
  const lowest = sorted.slice(-2);

  const prompt = `
A user completed a values assessment. Their top 3 values are:
${top.map(v => `• ${v.domain} (${v.score}/20)`).join("\n")}

Lowest values:
${lowest.map(v => `• ${v.domain} (${v.score}/20)`).join("\n")}

Write a warm, encouraging paragraph that:
- Reflects their top values
- Mentions possible reasons their lowest areas are not as prioritized
- Offers a suggestion to align future goals with their values
`;

  const response = await fetchAIResponse(prompt);

  return {
    type: "values-assessment",
    scores,
    feedback: response || "Insight unavailable.",
  };
};

export const analyzeLifeSatisfaction = async (responses) => {
  const totalScore = responses.reduce((acc, val) => acc + val, 0);
  const averageScore = totalScore / responses.length;

  let satisfactionLevel = "";
  let feedback = "";

  if (averageScore >= 6) {
    satisfactionLevel = "Extremely Satisfied";
    feedback = "Your score indicates that you're extremely satisfied with your life right now. You likely feel aligned with your values and goals, and overall things are going well.";
  } else if (averageScore >= 5) {
    satisfactionLevel = "Satisfied";
    feedback = "Your score indicates that you’re generally satisfied with your life. You likely have a strong sense of purpose and fulfillment.";
  } else if (averageScore >= 4) {
    satisfactionLevel = "Slightly Satisfied";
    feedback = "Your score indicates that you're slightly satisfied with your life. There may be room for improvement in certain areas.";
  } else if (averageScore === 3) {
    satisfactionLevel = "Neutral";
    feedback = "Your score suggests a neutral stance towards your life satisfaction. Let’s explore what areas are most meaningful to you.";
  } else if (averageScore >= 2) {
    satisfactionLevel = "Slightly Dissatisfied";
    feedback = "You might be feeling disconnected from your goals or unfulfilled in important areas.";
  } else if (averageScore >= 1) {
    satisfactionLevel = "Dissatisfied";
    feedback = "You may be facing challenges that are making it hard to feel content with your life right now.";
  } else {
    satisfactionLevel = "Extremely Dissatisfied";
    feedback = "You’re likely facing deep challenges that are impacting how you view your life. You’re not alone—and small steps can still lead to big changes.";
  }

  return {
    type: "life-satisfaction",
    score: averageScore,
    satisfactionLevel,
    feedback,
  };
};

export const analyzeBurnoutProductivity = async (responses) => {
  const burnoutResponses = responses.slice(0, 10);
  const productivityResponses = responses.slice(10);

  const burnoutScore = burnoutResponses.reduce((acc, val) => acc + val, 0);
  const productivityScore = productivityResponses.reduce((acc, val) => acc + val, 0);

  const prompt = `
You are a friendly and emotionally intelligent AI mental health assistant.

A user has completed a 20-question Burnout & Productivity Inventory. The scores are:
- Burnout Score (10–50): ${burnoutScore}
- Productivity Score (10–50): ${productivityScore}

Based on these scores:
1. Write a detailed insight (in "you" language) about their current mental state.
2. Identify if they are showing signs of burnout, productivity issues, or both.
3. Offer practical, evidence-based suggestions (journaling, CBT, rest, focus tools, etc.).
4. Be empathetic and encouraging. End with a supportive tone.

Respond with a friendly summary only — no headers or labels.
`;

  try {
    const response = await fetchAIResponse(prompt);

    return {
      type: "burnout-productivity",
      burnoutScore,
      productivityScore,
      feedback: response || "Insight unavailable.",
    };
  } catch (err) {
    console.error("❌ Error generating Burnout/Productivity analysis:", err);
    return null;
  }
};
// Add this to services/ai.js
export const generateJournalPromptsFromResult = async (result) => {
  const prompt = `
You are a mental health journaling assistant. Based on this test result, generate 5 reflective journaling prompts.

Test Result:
${JSON.stringify(result, null, 2)}

Only return the list of prompts.`;

  const response = await fetchAIResponse(prompt);

  const prompts = response
    .split(/\n+/)
    .filter((line) => line.trim())
    .map((line) => line.replace(/^\d+\.\s*/, "").trim());

  return prompts;
};
// src/services/ai.js

export const analyzeBrainDump = async (text) => {
  const prompt = `
You are a compassionate mental health assistant helping users reflect on their unfiltered thoughts.

Given the following brain dump, do the following:
1. Identify and label the dominant emotion(s) you detect.
2. Point out any cognitive distortions (if present).
3. Categorize thoughts (e.g., worries, goals, rants, creative ideas, repetitive loops).
4. Suggest 1-2 gentle actions or journaling prompts the user might take next.

Respond in this JSON format:
{
  "emotion": "...",
  "distortion": "...",
  "categories": ["..."],
  "suggestions": ["..."]
}

Brain Dump:
${text}
`;

  try {
    const response = await fetchAIResponse(prompt);
    const parsed = JSON.parse(response);
    return parsed;
  } catch (err) {
    console.error("Failed to parse brain dump analysis:", err);
    return { error: "Sorry, we couldn’t analyze this. Try again?" };
  }
};
// src/services/ai.js

export const analyzeWorryData = async (worryText) => {
  const prompt = `
You're a gentle cognitive therapist. A user shared the following worry:
"${worryText}"

Please help them understand where this worry might be coming from, how to reframe it, and offer reassurance in a calming, empathetic tone.
`;

  const response = await fetch('http://localhost:11434/api/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'mistral', // or your custom model name
      prompt: prompt,
      stream: false
    })
  });

  const data = await response.json();
  return data.response || "No insight generated.";
};

export const analyzeSleepEntry = async (sleepText) => {
  const prompt = `
You're a gentle sleep therapist. A user shared the following about their sleep:

"${sleepText}"

Please provide calming insights on their sleep quality, tips for better sleep, and emotional interpretation.
`;

  const response = await fetch('http://localhost:11434/api/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'mistral',
      prompt,
      stream: false
    })
  });

  const data = await response.json();
  return data.response || "No insight generated.";
};
export const analyzeJournalEntry = async (entryText, selectedTags = []) => {
  if (!entryText || entryText.trim().length === 0) {
    return "Please enter some text to analyze.";
  }

  const formattedTags = selectedTags.length ? selectedTags.join(', ') : 'None';

  const prompt = `
You are a compassionate, reflective therapist AI.

The user has submitted the following journal entry for emotional analysis and support:

📓 Journal Entry:
"${entryText}"

🏷️ Tags: ${formattedTags}

Please analyze this entry with care. Your response should include:
1. 🧠 Emotional tone detected
2. 🔁 Any behavioral or emotional patterns
3. 🌱 Supportive reflections or interpretations
4. 🛠️ Practical mental wellness suggestions or coping strategies

Respond in a warm, empathetic, human tone.
  `.trim();

  try {
    const response = await fetch('http://localhost:11434/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'mistral',
        prompt,
        stream: false
      })
    });

    if (!response.ok) {
      console.error('API error:', response.statusText);
      return "Our analysis system is currently offline. Please try again later.";
    }

    const data = await response.json();
    return data.response?.trim() || "No insights were generated. Try refining your entry.";
  } catch (error) {
    console.error('Error analyzing journal entry:', error);
    return "Oops! Something went wrong connecting to the AI. Try again soon.";
  }
};