import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const usuario = body?.usuario || 'Desconhecido';
    
    // Extract IP and User-Agent from headers
    const forwardedFor = request.headers.get('x-forwarded-for');
    const ip = forwardedFor ? forwardedFor.split(',')[0] : 'IP não identificado';
    const userAgent = request.headers.get('user-agent') || 'Dispositivo não identificado';
    
    // Format timestamp
    const dataHora = new Date().toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' });
    
    // Construct CallMeBot URL
    const baseUrl = 'http://api.callmebot.com/whatsapp.php';
    const params = new URLSearchParams({
      source: 'web',
      phone: '+5515981562279',
      apikey: '5588518',
      text: `🚨 ALERTA DE ACESSO - GustavoOS -👤 Usuário: ${usuario} - 🌍 IP: ${ip} - 💻 Dispositivo: ${userAgent} - ⏰ Horário: ${dataHora}`
    });
    
    const url = `${baseUrl}?${params.toString()}`;
    
    // Send request asynchronously
    const response = await fetch(url, { method: 'GET' });
    
    if (!response.ok) {
      console.error('CallMeBot notification failed:', response.statusText);
      return NextResponse.json({ success: false, error: 'Failed to send notification' }, { status: 500 });
    }
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error sending login notification:', error);
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}
