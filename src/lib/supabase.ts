// Supabase removed — contact form uses mailto-based submitContactMessage

export async function submitContactMessage(input: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): Promise<{ success: boolean; error?: string }> {
  try {
    const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined;
    if (!endpoint) {
      return { success: false, error: 'Form endpoint not configured. Set VITE_FORMSPREE_ENDPOINT in .env.' };
    }

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ name: input.name, email: input.email, subject: input.subject, message: input.message }),
    });

    const text = await res.text();
    let data: any = {};
    try {
      if (text) data = JSON.parse(text);
    } catch (e) {
      data = {};
    }

    if (!res.ok) {
      const err = data?.error || data?.message || `Form submission failed (status ${res.status})`;
      return { success: false, error: err };
    }

    // Formspree returns { ok: true } on success or 200/201 status codes
    return { success: true };
  } catch (err) {
    return { success: false, error: (err as Error).message };
  }
}
