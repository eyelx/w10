import { NextResponse } from 'next/server';

export async function GET() {

  const API_URL = 'https://dataexchange.gpf.or.th/OPENDATA/opnapi/opn00008';

  try {
    const response = await fetch(API_URL);
    
    if (!response.ok) {
      throw new Error(`ดึงข้อมูลไม่สำเร็จ Status: ${response.status}`);
    }

    const data = await response.json();

  
    return NextResponse.json({ 
      success: true, 
      data: data 
    });

  } catch (error) {
    return NextResponse.json({ 
      success: false, 
      error: error.message 
    }, { status: 500 });
  }
}