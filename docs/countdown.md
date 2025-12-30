# Countdown Block

The `countdown` block creates urgency by displaying a live ticking timer towards a specific date.

## JSON Structure

```json
{
  "type": "countdown",
  "headline": "Offer Ends Soon",
  "subtext": "Don't miss out!",
  "targetDate": "2026-12-31T23:59:59"
}
```

## Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `type` | String | Yes | Must be `"countdown"`. |
| `targetDate` | String | Yes | ISO 8601 Date string (e.g., `YYYY-MM-DDTHH:MM:SS`). |
| `headline` | String | No | Main text above timer. |
| `subtext` | String | No | Text below timer. |
