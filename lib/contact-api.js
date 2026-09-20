// Contact form -> Web3Forms (https://web3forms.com). Every message is emailed straight to your inbox.
// No backend or database is needed.
//
// The access key is meant to be public (like a Firebase key), so it is safe to keep it in the code.
// To use a different key without editing code, set NEXT_PUBLIC_WEB3FORMS_KEY (e.g. in Vercel).

const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "ebc5ca3b-4aa5-4ef7-b9ac-53d4ff7fd9d8";
const ENDPOINT = "https://api.web3forms.com/submit";

export async function sendContactMessage(form) {
  const formData = new FormData();
  formData.append("access_key", ACCESS_KEY);
  formData.append("from_name", "Portfolio Contact Form");
  formData.append("subject", form.subject || `New portfolio message from ${form.name}`);
  formData.append("name", form.name);
  formData.append("email", form.email);
  formData.append("message", form.message);

  let res;
  try {
    res = await fetch(ENDPOINT, { method: "POST", body: formData });
  } catch {
    throw new Error("Could not reach the server. Please check your internet connection and try again.");
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.success) {
    throw new Error(data.message || "Something went wrong. Please try again.");
  }
}
