// Mock AI Service for Four2 Wardrobe
// Simulates the locked system prompt logic requested by the user.

export interface OutfitSuggestion {
  id: string;
  text: string;
  items: string[];
  reasoning: string;
  rulesApplied: string[];
}

const LOCKED_RULES = [
  "No cardinal sins",
  "Sleeve rolls per temp",
  "Buttons per formality",
  "Dry-clean after 3 wears for full suit",
  "Rotation 10 days starting on wear day",
  "Pocket square variation",
  "Non-negotiables: cane in right hand",
  "Pre-protection for planned outfits"
];

export async function suggestOutfit(userPrompt: string, history: any[]): Promise<OutfitSuggestion> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1500));

  const lowerPrompt = userPrompt.toLowerCase();
  
  let responseText = "";
  let items: string[] = [];
  let reasoning = "";

  if (lowerPrompt.includes("wedding") || lowerPrompt.includes("formal")) {
    responseText = "For a formal occasion, I recommend the Midnight Navy Three-Piece Suit. Remember, the waistcoat adds a layer of formality and keeps the silhouette clean.";
    items = ["Midnight Navy Blazer", "Midnight Navy Trousers", "Midnight Navy Waistcoat", "Crisp White Spread Collar Shirt", "Burgundy Grenadine Tie", "Black Oxford Shoes"];
    reasoning = "The three-piece suit is non-negotiable for this level of formality. The burgundy tie provides a rich contrast without breaking the color temperature.";
  } else if (lowerPrompt.includes("date") || lowerPrompt.includes("dinner")) {
    responseText = "A smart-casual approach is best here. Let's go with a textured blazer and contrasting trousers.";
    items = ["Charcoal Flannel Blazer", "Cream Wool Trousers", "Light Blue Chambray Shirt", "Dark Brown Loafers", "Pocket Square (Puff Fold)"];
    reasoning = "Separates show intention without trying too hard. The chambray shirt adds a touch of relaxed elegance.";
  } else if (lowerPrompt.includes("weekend") || lowerPrompt.includes("casual")) {
    responseText = "Elevated casual. Comfort without sacrificing structure.";
    items = ["Navy Harrington Jacket", "White Heavyweight T-Shirt", "Raw Denim Jeans", "White Leather Sneakers", "Cane (Right Hand)"];
    reasoning = "Classic staples. The Harrington jacket provides structure that a hoodie cannot.";
  } else {
    responseText = "I've analyzed your request. Based on the current rotation and weather, here is a balanced suggestion.";
    items = ["Grey Herringbone Blazer", "Navy Chinos", "White Oxford Shirt", "Navy Knit Tie", "Brown Brogues"];
    reasoning = "A versatile look suitable for most day-to-day engagements. Ensures rotation integrity.";
  }

  // Append mandatory rule checks
  const ruleNote = `\n\n[System Note: Rotation timer started. Full suit must be dry-cleaned together after 3 wears to maintain color consistency. Remember: Cane in right hand.]`;
  
  return {
    id: Math.random().toString(36).substr(2, 9),
    text: responseText + ruleNote,
    items: items,
    reasoning: reasoning,
    rulesApplied: LOCKED_RULES
  };
}
