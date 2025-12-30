# Steps Block

The `steps` block outlines a process, timeline, or "how it works" flow. It automatically numbers the items.

## JSON Structure

```json
{
  "type": "steps",
  "headline": "How It Works",
  "items": [
    {
      "title": "Sign Up",
      "description": "Create your free account."
    },
    {
      "title": "Download",
      "description": "Get the file instantly."
    }
  ]
}
```

## Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `type` | String | Yes | Must be `"steps"`. |
| `headline` | String | No | Section title. |
| `items` | Array | Yes | List of step objects. |

### Item Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `title` | String | Yes | The step title. |
| `description` | String | Yes | Detail text for the step. |
