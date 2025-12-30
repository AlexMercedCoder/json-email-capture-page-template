# CTA (Call to Action) Block

The `cta` block is the primary conversion point. It features a headline, persuasive text, and an email capture form that triggers the download logic.

## JSON Structure

```json
{
  "type": "cta",
  "headline": "Get It Now",
  "text": "Enter your email to receive the download immediately.",
  "buttonLabel": "Send Me The File"
}
```

## Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `type` | String | Yes | Must be `"cta"`. |
| `headline` | String | No | Heading above the form. |
| `text` | String | No | Descriptive text or instructions. |
| `buttonLabel` | String | No | Text on the submit button. Defaults to "Submit". |
