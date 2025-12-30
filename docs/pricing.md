# Pricing Block

The `pricing` block displays a comparison of different plans or options. It supports highlighting a "featured" plan.

## JSON Structure

```json
{
  "type": "pricing",
  "headline": "Choose Your Plan",
  "items": [
    {
      "plan": "Standard",
      "price": "$49",
      "description": "The basics.",
      "features": ["Module 1", "Module 2"],
      "buttonLabel": "Buy Now",
      "buttonUrl": "#"
    },
    {
      "plan": "Premium",
      "price": "$99",
      "description": "Everything included.",
      "features": ["Module 1", "Module 2", "Bonus Content"],
      "featured": true,
      "buttonLabel": "Go Premium"
    }
  ]
}
```

## Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `type` | String | Yes | Must be `"pricing"`. |
| `headline` | String | No | Section title. |
| `items` | Array | Yes | List of pricing card objects. |

### Item Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `plan` | String | Yes | Name of the plan (e.g., "Pro"). |
| `price` | String | Yes | Display price (e.g., "$99"). |
| `description` | String | No | Short subtitle text. |
| `features` | Array<String> | Yes | List of feature strings. |
| `buttonLabel` | String | No | CTA button text. |
| `buttonUrl` | String | No | URL destination for the button. |
| `featured` | Boolean | No | If true, highlights the card. |
