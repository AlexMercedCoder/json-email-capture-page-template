# Integrations Configuration

The `integrations` object configures the "backend" logic for email capture and file delivery.

## JSON Structure

```json
{
  "integrations": {
    "googleFormActionUrl": "https://docs.google.com/forms/...",
    "emailFieldEntryId": "entry.123456789",
    "downloadUrl": "https://example.com/file.pdf"
  }
}
```

## Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `googleFormActionUrl` | String | Yes | The submission URL for your Google Form. |
| `emailFieldEntryId` | String | Yes | The input ID for the email field (e.g., `entry.12345`). |
| `downloadUrl` | String | Yes | Direct link to the file to be downloaded upon success. |
