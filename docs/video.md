# Video Block

The `video` block embeds a YouTube or Vimeo video in a responsive container.

## JSON Structure

```json
{
  "type": "video",
  "headline": "Watch the Demo",
  "backgroundColor": "#f0f0f0",
  "platform": "youtube",
  "videoId": "dQw4w9WgXcQ"
}
```

## Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `type` | String | Yes | Must be `"video"`. |
| `platform` | String | Yes | `"youtube"` or `"vimeo"`. |
| `videoId` | String | Yes | The unique ID of the video (not the full URL). |
| `headline` | String | No | Title above the video. |
| `backgroundColor` | String | No | CSS color for the section background. |
