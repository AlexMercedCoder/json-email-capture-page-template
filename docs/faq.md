# FAQ Block

The `faq` block renders an accordion-style list of Frequently Asked Questions.

## JSON Structure

```json
{
  "type": "faq",
  "headline": "Common Questions",
  "items": [
    {
      "question": "Is it refundable?",
      "answer": "Yes, within 30 days."
    }
  ]
}
```

## Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `type` | String | Yes | Must be `"faq"`. |
| `headline` | String | No | Title of the section. |
| `items` | Array | Yes | List of Q&A objects. |

### Item Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `question` | String | Yes | The question text. |
| `answer` | String | Yes | The answer text. HTML is allowed. |
