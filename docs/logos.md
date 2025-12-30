# Logos Block

The `logos` block displays a row of images, typically used for client logos, press mentions, or "Trusted By" sections. Images are grayscale by default and colorize on hover.

## JSON Structure

```json
{
  "type": "logos",
  "headline": "As Seen On",
  "images": [
    { "url": "https://example.com/logo1.png", "alt": "Company A" },
    { "url": "https://example.com/logo2.png", "alt": "Company B" }
  ]
}
```

## Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `type` | String | Yes | Must be `"logos"`. |
| `headline` | String | No | Small text above the logos. |
| `images` | Array | Yes | List of image objects. |

### Image Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `url` | String | Yes | URL to the logo image. |
| `alt` | String | No | Alt text for accessibility. |
