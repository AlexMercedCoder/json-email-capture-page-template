# Features Block

The `features` block displays a grid of items, each with an icon, title, and description. It's perfect for highlighting benefits or key selling points.

## JSON Structure

```json
{
  "type": "features",
  "items": [
    {
      "icon": "star",
      "title": "Feature One",
      "description": "Description of the first feature."
    },
    {
      "icon": "bolt",
      "title": "Fast Performance",
      "description": "We ensure lightning fast speeds."
    }
  ]
}
```

## Icons
This template uses [Google Material Symbols](https://fonts.google.com/icons). Use the "snake_case" name of any icon (e.g., `rocket_launch`, `check_circle`).

## Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `type` | String | Yes | Must be `"features"`. |
| `items` | Array | Yes | List of feature objects. |

### Item Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `icon` | String | Yes | Material Symbol name. |
| `title` | String | Yes | Title of the feature. |
| `description` | String | Yes | Short description text. |
