# 1HourDeveloper Landing Page

This repository contains the landing page for 1HourDeveloper.

## Google Sheets Consultation Integration Setup

Submitted consultations from both the `LeadForm` section and `LeadModal` popups automatically stream to your Google Sheet.

### Step 1: Set up Google Apps Script on your Google Sheet
1. Open your **Google Sheet** where you want to receive consultation submissions.
2. Click **Extensions** > **Apps Script**.
3. Replace any existing code with the following snippet:

```javascript
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = {};
    
    // Parse data whether sent as JSON body or form parameters
    if (e && e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch (err) {
        data = e.parameter || {};
      }
    } else if (e && e.parameter) {
      data = e.parameter;
    }
    
    // Add column headers if sheet is empty
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["Submitted At", "Name", "Email", "Phone", "Project Details", "Budget Range"]);
      sheet.getRange(1, 1, 1, 6).setFontWeight("bold").setBackground("#E2E8F0");
    }
    
    // Append submitted consultation row
    sheet.appendRow([
      data.submittedAt || new Date().toLocaleString(),
      data.name || "",
      data.email || "",
      data.phone || "",
      data.details || "",
      data.budget || ""
    ]);
    
    return ContentService.createTextOutput(JSON.stringify({ "result": "success" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ "result": "error", "error": error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

4. Click **Deploy** > **New deployment**.
5. Select type: **Web app**.
6. Set **Execute as**: *Me*.
7. Set **Who has access**: *Anyone*.
8. Click **Deploy**, authorize permissions, and copy the **Web app URL**.

### Step 2: Configure Environment Variable
Add the deployed Web App URL to your `.env` file (or build variables):

```env
VITE_GOOGLE_SHEETS_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
```

---

## Development

```bash
npm run dev
npm run build
```

