# Theme Configuration

The `theme` object allows you to customize the color palette and typography of the site. These values map directly to CSS variables.

## JSON Structure

```json
{
  "theme": {
    "primaryColor": "#6200EE",
    "secondaryColor": "#03DAC6",
    "backgroundColor": "#FFFFFF",
    "surfaceColor": "#FFFFFF",
    "onPrimary": "#FFFFFF",
    "onSurface": "#000000",
    "fontFamily": "'Roboto', sans-serif"
  }
}
```

## Fields

| Field | Type | Default | Description |
|-------|------|---------|-------------|
| `primaryColor` | Hex Color | `#6200EE` | Main brand color (buttons, icons). |
| `secondaryColor` | Hex Color | `#03DAC6` | Accent color. |
| `backgroundColor` | Hex Color | `#F5F5F5` | Site background color. |
| `surfaceColor` | Hex Color | `#FFFFFF` | Background for cards (features, testimonials). |
| `onPrimary` | Hex Color | `#FFFFFF` | Text color on top of primary color. |
| `onSurface` | Hex Color | `#000000` | Text color on top of surface color. |
| `fontFamily` | String | `Roboto` | Font stack for the body text. |
