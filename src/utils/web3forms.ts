import {siteConfig} from '../config/siteConfig';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

export interface Web3FormsPayload {
  subject: string;
  replyto: string;
  fromName?: string;
  fields: Record<string, string>;
}

export interface Web3FormsResult {
  ok: boolean;
  error?: string;
}

export async function submitToWeb3Forms({
  subject,
  replyto,
  fromName = siteConfig.brand.name,
  fields,
}: Web3FormsPayload): Promise<Web3FormsResult> {
  const accessKey = siteConfig.contact.web3formsAccessKey;
  if (!accessKey) {
    return {
      ok: false,
      error: 'Email delivery is not configured yet. Please email or message us on WhatsApp directly.',
    };
  }

  try {
    const formData = new FormData();
    formData.append('access_key', accessKey);
    formData.append('subject', subject);
    formData.append('from_name', fromName);
    formData.append('replyto', replyto);

    for (const [key, value] of Object.entries(fields)) {
      formData.append(key, value);
    }

    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      body: formData,
    });

    const rawText = await response.text();
    let data: {success?: boolean; message?: string} | null = null;
    try {
      data = JSON.parse(rawText) as {success?: boolean; message?: string};
    } catch {
      data = null;
    }

    if (!response.ok || !data?.success) {
      return {
        ok: false,
        error:
          data?.message ||
          `Form submission failed (HTTP ${response.status}). Please try again or email ${siteConfig.contact.emailPlaceholder}.`,
      };
    }

    return {ok: true};
  } catch (err) {
    const detail = err instanceof Error && err.message ? ` (${err.message})` : '';
    return {
      ok: false,
      error: `Could not reach Web3Forms${detail}. Please check your connection, disable any ad-blocker briefly, or email ${siteConfig.contact.emailPlaceholder}.`,
    };
  }
}
