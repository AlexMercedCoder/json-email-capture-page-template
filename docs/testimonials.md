# Testimonials Block

The `testimonials` block builds social proof by displaying quotes from satisfied users.

## JSON Structure

```json
{
  "type": "testimonials",
  "headline": "What Others Say",
  "items": [
    {
      "name": "Jane D.",
      "role": "CEO @ TechCo",
      "quote": "This product changed my life!",
      "avatar": "https://example.com/jane.jpg"
    }
  ]
}
```

## Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `type` | String | Yes | Must be `"testimonials"`. |
| `headline` | String | No | Title of the section. |
| `items` | Array | Yes | List of testimonial objects. |

### Item Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `name` | String | Yes | Name of the person. |
| `quote` | String | Yes | The testimonial text. |
| `role` | String | No | Job title or company. |
| `avatar` | String | No | URL to a profile picture. |
