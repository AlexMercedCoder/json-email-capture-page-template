# Footer Block

The `footer` block appears at the bottom of the page. It contains copyright text and a list of secondary links (e.g., Privacy Policy).

## JSON Structure

```json
{
  "type": "footer",
  "text": "© 2026 Company Name. All Rights Reserved.",
  "links": [
    { "label": "Privacy", "url": "/privacy" },
    { "label": "Terms", "url": "/terms" }
  ]
}
```

## Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `type` | String | Yes | Must be `"footer"`. |
| `text` | String | No | Main footer text. |
| `links` | Array | No | List of link objects. |

### Link Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `label` | String | Yes | Text to display for the link. |
| `url` | String | Yes | Destination URL. |
