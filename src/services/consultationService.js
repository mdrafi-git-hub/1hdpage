/**
 * Service to submit consultation lead data to Google Sheets
 */

const DEFAULT_SCRIPT_URL = "https://script.google.com/macros/s/AKfycby1ZRF5rIPDKlS3gf61VHdkAIelvLstrNbLMmRe8YcbsIrN4bX_MokxStbHcPV_ZrFxlw/exec";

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
    // Simulate delay for smooth UI feedback when URL is pending setup
    await new Promise((resolve) => setTimeout(resolve, 800));
    return { success: true, warning: "Google Sheets URL not configured yet" };
  }

  try {
    // Note: Google Apps Script Web Apps require no-cors mode due to cross-origin redirect behavior
    await fetch(scriptUrl, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify(payload),
    });

    return { success: true };
  } catch (error) {
    console.error("Error submitting consultation to Google Sheets:", error);
    return { success: false, error };
  }
};
