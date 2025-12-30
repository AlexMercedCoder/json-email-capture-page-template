# Content Block

The `content` block allows you to insert freeform HTML text. Use this for storytelling, detailed explanations, or any rich text needs.

## JSON Structure

```json
{
  "type": "content",
  "html": "<h2>Our Story</h2><p>This is a paragraph of <strong>bold</strong> text.</p>"
}
```

## Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `type` | String | Yes | Must be `"content"`. |
| `html` | String | Yes | Raw HTML string. basic tags like `h2`, `p`, `strong`, `ul`, `li` are styled automatically. |
