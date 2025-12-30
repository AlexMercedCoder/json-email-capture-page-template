# Gallery Block

The `gallery` block displays a responsive grid of images with optional hover captions.

## JSON Structure

```json
{
  "type": "gallery",
  "headline": "Product Screenshots",
  "images": [
    {
      "url": "https://example.com/img1.jpg",
      "caption": "Dashboard View"
    },
    {
      "url": "https://example.com/img2.jpg"
    }
  ]
}
```

## Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `type` | String | Yes | Must be `"gallery"`. |
| `headline` | String | No | Section title. |
| `images` | Array | Yes | List of image objects. |

### Image Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `url` | String | Yes | Image source URL. |
| `caption` | String | No | Text that appears on hover. |
