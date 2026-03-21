import { NextRequest, NextResponse } from 'next/server';

interface MpesaCallbackItem {
  Name: string;
  Value?: string | number;
}

interface MpesaCallbackData {
  MerchantRequestID: string;
  CheckoutRequestID: string;
  ResultCode: number;
  ResultDesc: string;
  CallbackMetadata?: {
    Item: MpesaCallbackItem[];
  };
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    
    // Safaricom sends the callback data in this structure
    const callbackData = body.Body.stkCallback as MpesaCallbackData;
    
    console.log('M-Pesa Callback Received:', JSON.stringify(callbackData, null, 2));

    const { ResultCode, ResultDesc } = callbackData;

    if (ResultCode === 0 && callbackData.CallbackMetadata) {
      // Transaction was successful
      const metaData = callbackData.CallbackMetadata.Item;
      const amount = metaData.find((item) => item.Name === 'Amount')?.Value;
      const receipt = metaData.find((item) => item.Name === 'MpesaReceiptNumber')?.Value;
      const phone = metaData.find((item) => item.Name === 'PhoneNumber')?.Value;
      
      console.log(`✅ SUCCESS: Receipt ${receipt}, Amount ${amount}, Phone ${phone}`);
    } else {
      // Transaction failed
      console.log(`❌ FAILED: ${ResultDesc} (Code: ${ResultCode})`);
    }

    return NextResponse.json({ ResultCode: 0, ResultDesc: "Success" });
  } catch (error) {
    console.error('Error handling M-Pesa callback:', error);
    return NextResponse.json({ ResultCode: 1, ResultDesc: "Internal Server Error" }, { status: 500 });
  }
}
