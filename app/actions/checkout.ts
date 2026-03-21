'use server';

import { initiateSTKPush } from '@/lib/mpesa';

export async function processCheckout(formData: FormData) {
  const phoneNumber = formData.get('phone') as string;
  const amount = parseFloat(formData.get('amount') as string);

  // Format phone number to 254... if needed
  let formattedPhone = phoneNumber.trim();
  if (formattedPhone.startsWith('0')) {
    formattedPhone = '254' + formattedPhone.slice(1);
  } else if (formattedPhone.startsWith('+')) {
    formattedPhone = formattedPhone.slice(1);
  }

  try {
    const result = await initiateSTKPush(formattedPhone, amount);
    return { success: true, data: result };
  } catch (error) {
    console.error('M-Pesa Error:', error);
    return { success: false, error: 'Failed to initiate M-Pesa payment. Check your configuration.' };
  }
}
