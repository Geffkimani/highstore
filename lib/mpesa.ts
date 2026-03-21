function formatPhoneNumber(phone: string) {
  // Convert 07XXXXXXX to 2547XXXXXXX
  if (phone.startsWith('0')) return '254' + phone.slice(1);
  if (phone.startsWith('+254')) return phone.slice(1);
  return phone;
}

export async function getMpesaAccessToken() {
  const consumerKey = process.env.MPESA_CONSUMER_KEY;
  const consumerSecret = process.env.MPESA_CONSUMER_SECRET;

  if (!consumerKey || !consumerSecret)
    throw new Error('MPESA_CONSUMER_KEY or MPESA_CONSUMER_SECRET not set in .env');

  const auth = Buffer.from(`${consumerKey}:${consumerSecret}`).toString('base64');

  const response = await fetch(
    'https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials',
    { headers: { Authorization: `Basic ${auth}` } }
  );

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`M-Pesa Token Error: ${response.status} - ${errorText}`);
  }

  const data = await response.json();
  return data.access_token;
}

export async function initiateSTKPush(phoneNumber: string, amount: number) {
  if (amount <= 0) throw new Error('Amount must be greater than 0');

  const formattedPhone = formatPhoneNumber(phoneNumber);
  const accessToken = await getMpesaAccessToken();

  const shortcode = process.env.MPESA_SHORTCODE;
  const passkey = process.env.MPESA_PASSKEY;
  const callbackUrl = process.env.MPESA_CALLBACK_URL;

  if (!shortcode || !passkey || !callbackUrl)
    throw new Error('MPESA_SHORTCODE, MPESA_PASSKEY or MPESA_CALLBACK_URL missing in .env');

  // Safe timestamp YYYYMMDDHHMMSS
  const now = new Date();
  const pad = (n: number) => n.toString().padStart(2, '0');
  const timestamp = `${now.getFullYear()}${pad(now.getMonth()+1)}${pad(now.getDate())}${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`;

  const password = Buffer.from(`${shortcode}${passkey}${timestamp}`).toString('base64');

  const body = {
    BusinessShortCode: shortcode,
    Password: password,
    Timestamp: timestamp,
    TransactionType: 'CustomerPayBillOnline',
    Amount: Math.round(amount),
    PartyA: formattedPhone,
    PartyB: shortcode,
    PhoneNumber: formattedPhone,
    CallBackURL: callbackUrl,
    AccountReference: 'HighStore',
    TransactionDesc: 'Payment for HighStore order',
  };

  const response = await fetch(
    'https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest',
    {
      method: 'POST',
      headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    }
  );

  if (!response.ok) {
    const errorText = await response.text();
    console.error('STK Push Failed:', body, errorText);
    throw new Error(`M-Pesa STK Push Error: ${response.status} - ${errorText}`);
  }

  return await response.json();
}
