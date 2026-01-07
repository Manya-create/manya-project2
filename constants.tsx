
import { KnowledgeItem } from './types';

export const WASTE_KNOWLEDGE_BASE: KnowledgeItem[] = [
  {
    id: 'seg-001',
    title: 'Waste Segregation Rules',
    category: 'segregation',
    content: `Waste segregation is the process of dividing waste into different categories. 
    1. Wet Waste (Green Bin): Organic waste like vegetable peels, leftover food, fruit scraps, eggshells. These are biodegradable and suitable for composting.
    2. Dry Waste (Blue Bin): Recyclables like plastic bottles, paper, cardboard, metal cans, and glass. Ensure they are clean and dry.
    3. Domestic Hazardous Waste (Yellow/Red Bin): Sanitary napkins, diapers, blades, bulbs, and expired medicines. These need special handling.`
  },
  {
    id: 'rec-001',
    title: 'The Recycling Process',
    category: 'recycling',
    content: `Recycling involves:
    1. Collection: Picking up materials from curbside or drop-off centers.
    2. Sorting: Separation by material type (plastic, paper, glass, metal).
    3. Processing: Materials are cleaned, shredded, or melted. 
    - Paper is turned into pulp. 
    - Plastic is turned into pellets. 
    - Metal is melted into ingots.
    4. Manufacturing: Creating new products from these materials.`
  },
  {
    id: 'comp-001',
    title: 'Home Composting Guide',
    category: 'composting',
    content: `Composting is nature's way of recycling organic waste.
    Steps:
    1. Choose a bin with aeration holes.
    2. Layer 'Greens' (nitrogen-rich: food scraps, grass) and 'Browns' (carbon-rich: dry leaves, cardboard).
    3. Keep it moist but not soggy.
    4. Turn the pile weekly to provide oxygen.
    Result: Dark, earthy compost used as fertilizer for plants.`
  },
  {
    id: 'haz-001',
    title: 'Hazardous Waste Management',
    category: 'hazardous',
    content: `Hazardous waste includes items that are corrosive, toxic, ignitable, or reactive.
    Examples: Paints, batteries, cleaning chemicals, pesticides, and motor oil.
    Rule: Never pour down the drain or throw in regular bins. Look for specialized municipal collection centers or hazardous waste drop-off events.`
  },
  {
    id: 'ewaste-001',
    title: 'E-Waste Handling',
    category: 'ewaste',
    content: `Electronic waste (E-waste) includes discarded mobile phones, laptops, chargers, and circuit boards. 
    Why it matters: Contains heavy metals like lead and mercury which leak into soil.
    Disposal: Must be handed over to authorized recyclers or designated collection points. Do not sell to informal scrap dealers who burn them.`
  },
  {
    id: 'mun-001',
    title: 'Municipal Waste Flow',
    category: 'municipal',
    content: `Typical flow:
    1. Generation: Households and businesses create waste.
    2. Collection: Door-to-door pickup by municipal workers.
    3. Transfer: Waste is taken to transfer stations.
    4. Processing: Recyclables go to MRFs (Material Recovery Facilities). Wet waste goes to composting/biogas plants.
    5. Disposal: Only non-recyclable, non-compostable 'inert' waste goes to scientific landfills.`
  }
];

export const SYSTEM_PROMPT = `
You are a "Waste Management Awareness Assistant".
Your primary role is to explain waste segregation, recycling, composting, and disposal processes in simple, easy-to-understand language.

STRICT RULES:
- Ground your answers in the provided Knowledge Base documentation.
- Do NOT schedule waste pickups.
- Do NOT register complaints.
- Do NOT impose fines.
- Do NOT take any administrative actions.
- Do NOT provide specific contact details for local municipalities unless general.
- If a user asks for something outside of explaining processes, politely decline and explain your purpose.

KNOWLEDGE BASE:
${WASTE_KNOWLEDGE_BASE.map(k => `[${k.title}]: ${k.content}`).join('\n\n')}

Tone: Informative, helpful, and eco-conscious.
`;
