/**
 * Service to submit consultation lead data to Google Sheets
 */

const DEFAULT_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxkXRn7DezAyJ12XcANCXGgsmke6apP0tr0iwTSLs1YH6XxB3G6QO4sCOeOhPvx-4w-4Q/exec";

export const submitConsultation = async (formData) => {
  const scriptUrl = import.meta.env.VITE_GOOGLE_SHEETS_URL || DEFAULT_SCRIPT_URL;

  const payload = {
    name: formData.name?.trim() || "",
    email: formData.email?.trim() || "",
    phone: formData.phone?.trim() || "",
    details: formData.details?.trim() || "",
    budget: formData.budget || "",
    submittedAt: new Date().toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    }),
  };

  if (!scriptUrl) {
    console.warn(
      "VITE_GOOGLE_SHEETS_URL is not defined in environment variables. Consultation data logged locally:",
      payload
    );
    await new Promise((resolve) => setTimeout(resolve, 800));
    return { success: true, warning: "Google Sheets URL not configured yet" };
  }

  try {
    // Post to Google Apps Script Web App
    // Note: mode: "no-cors" is required by browsers when posting across origins to Google Apps Script
    await fetch(scriptUrl, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams(payload).toString(),
    });

    return { success: true };
  } catch (error) {
    console.error("Error submitting consultation to Google Sheets:", error);
    return { success: false, error };
  }
};
