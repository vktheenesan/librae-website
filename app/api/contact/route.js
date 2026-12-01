import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { name, email, entity, interest, region, message } = await request.json();

    if (!name || !email || !entity || !interest || !region || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    console.log(`[Librae Inbound Lead] From: ${name} (${email}) | Entity: ${entity} | Interest: ${interest} | Region: ${region}`);

    // Email notification dispatch
    if (process.env.RESEND_API_KEY) {
      try {
        const { Resend } = await import('resend');
        const resend = new Resend(process.env.RESEND_API_KEY);

        const recipients = region === 'India' || interest.toLowerCase().includes('kathir') || interest.toLowerCase().includes('india')
          ? ['theenesanvk@librae.work', 'sreebalajisampath@librae.work']
          : ['theenesanvk@librae.work'];

        const subject = `[Librae Inbound Portal] ${entity} - ${interest} (${region})`;
        const bodyText = `LIBRAE AI LABS INBOUND TRANSMISSION\n` +
          `===================================\n` +
          `Name:     ${name}\n` +
          `Email:    ${email}\n` +
          `Entity:   ${entity}\n` +
          `Interest: ${interest}\n` +
          `Region:   ${region}\n` +
          `Timestamp: ${new Date().toISOString()}\n\n` +
          `Message:\n${message}\n` +
          `===================================\n` +
          `Routing: Global Principal Architect & India Sovereign Managing Director`;

        // Attempt dispatch to official executive inboxes
        const sendResult = await resend.emails.send({
          from: 'Librae Portal <onboarding@resend.dev>',
          to: recipients,
          subject: subject,
          text: bodyText,
        });

        // If domain restriction blocks external delivery, fallback to registered dev inbox
        if (sendResult.error) {
          console.warn('[Resend Domain Warning]', sendResult.error.message, '-> Fallback to verified testing address');
          await resend.emails.send({
            from: 'Librae Portal <onboarding@resend.dev>',
            to: ['oneedusmartresources@gmail.com'],
            subject: `[FORWARDED TO EXECUTIVE TEAM] ${subject}`,
            text: `(Delivered via verified inbox while custom domain DNS is being confirmed)\n\nTarget Inboxes: ${recipients.join(', ')}\n\n` + bodyText,
          });
        }
      } catch (e) {
        console.warn('Resend notification exception handled:', e.message);
      }
    }

    return NextResponse.json({ 
      success: true, 
      message: 'Transmission successfully received and queued for architectural review.'
    });
  } catch (error) {
    console.error('Error in contact API route:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
