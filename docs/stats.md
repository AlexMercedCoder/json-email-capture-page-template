# Stats Block

The `stats` block helps you demonstrate scale and success with big, bold numbers.

## JSON Structure

```json
{
  "type": "stats",
  "items": [
    {
      "value": "10k+",
      "label": "Happy Users"
    },
    {
      "value": "500+",
      "label": "Projects Built"
    }
  ]
}
```

## Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `type` | String | Yes | Must be `"stats"`. |
| `items` | Array | Yes | List of stat objects. |

### Item Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `value` | String | Yes | The number or text to display prominently. |
| `label` | String | Yes | The context label below the number. |
