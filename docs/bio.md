# Bio Block

The `bio` block is used to introduce an author, speaker, or creator. It features a profile image, name, role, rich text bio, and social links.

## JSON Structure

```json
{
  "type": "bio",
  "name": "Alex Merced",
  "role": "Developer Advocate",
  "imageUrl": "https://example.com/alex.jpg",
  "imagePosition": "left",
  "bioHtml": "<p>Alex has been coding for <strong>20 years</strong>...</p>",
  "socials": [
    { "label": "Twitter", "url": "https://twitter.com/alexmerced" }
  ]
}
```

## Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `type` | String | Yes | Must be `"bio"`. |
| `name` | String | Yes | Name of the person. |
| `role` | String | No | Title or Job Role. |
| `imageUrl` | String | Yes | URL to profile photo. |
| `imagePosition` | String | No | `"left"` (default) or `"right"`. |
| `bioHtml` | String | Yes | Rich text HTML description. |
| `socials` | Array | No | List of social link objects `{label, url}`. |
