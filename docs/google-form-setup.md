# How to Set Up Google Forms Integration

This template allows you to capture emails directly to a Google Sheet without paying for a backend server or 3rd-party service. We do this by "hacking" the Google Form submission process.

## Step-by-Step Guide

### 1. Create a Google Form
1. Go to [Google Forms](https://forms.google.com) and create a new **Blank Form**.
2. Name it something like "Offer Page Conversion".
3. **Delete** any default questions.
4. Add **one** question:
   - **Type**: Short Answer
   - **Question**: "Email"
5. (Optional) Turn off "Collect email addresses" in Settings to keep it simple, or leave it on if you know how to handle the `emailAddress` field key. *Simplest method is to just use a custom Question field for Email.*

### 2. Get the Pre-filled Link
1. Click the **three vertical dots** (top right) > **Get pre-filled link**.
2. A new tab opens with your form.
3. In the "Email" field, type a placeholder like: `test@test.com`.
4. Click **Get Link** at the bottom.
5. A popup says "Copy Link". Click **Copy Link**.

### 3. Extract the Data
Paste the link into a notepad. It will look like this:

`https://docs.google.com/forms/d/e/1FAIpQLSf...LONG_ID.../viewform?usp=pp_url&entry.123456789=test@test.com`

You need two things from this URL:

#### A. The Action URL
Take the first part of the URL, but change `/viewform` to `/formResponse`.

**Original**: `https://docs.google.com/forms/d/e/1FA.../viewform`
**Action URL**: `https://docs.google.com/forms/d/e/1FA.../formResponse`

#### B. The Entry ID
Look for the part that says `entry.XXXXXX=test@test.com`.
The ID is `entry.XXXXXX`. Note the number.

### 4. Update config.json
Open your `config.json` file and update the `integrations` section:

```json
"integrations": {
  "googleFormActionUrl": "https://docs.google.com/forms/d/e/1FA.../formResponse",
  "emailFieldEntryId": "entry.123456789", 
  "downloadUrl": "..."
}
```

### 5. Test It
1. Refresh your Offer Page.
2. Enter an email in the CTA box.
3. Click Submit.
4. Go to your Google Form -> **Responses** tab. You should see the new email there!
5. (Optional) In Google Forms, click "Link to Sheets" to have all emails go straight to a Google Sheet.
