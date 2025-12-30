# Hero Block

The `hero` block is typically the first section of your page. It features a large background image, a headline, and a subheadline.

## JSON Structure

```json
{
  "type": "hero",
  "headline": "Your Main Headline",
  "subheadline": "A supportive subheadline to drive interest.",
  "backgroundImage": "https://example.com/image.jpg"
}
```

## Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `type` | String | Yes | Must be `"hero"`. |
| `headline` | String | Yes | The main title text. |
| `subheadline` | String | No | Secondary text below the headline. |
| `backgroundImage` | String | No | URL to a background image. |
