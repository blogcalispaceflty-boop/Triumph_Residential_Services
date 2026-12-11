<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>New Contact Inquiry</title>
</head>
<body style="margin:0; padding:0; background-color:#F4F8FB; font-family: Arial, Helvetica, sans-serif;">

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#F4F8FB; padding:30px 15px;">
        <tr>
            <td align="center">

                <table role="presentation" width="600" cellpadding="0" cellspacing="0"
                       style="max-width:600px; width:100%; background:#ffffff; border-radius:12px; overflow:hidden;
                              box-shadow:0 4px 20px rgba(50,95,130,0.10);">

                    {{-- Header --}}
                    <tr>
                        <td style="background:#325F82; padding:24px 30px;">
                            <h1 style="margin:0; color:#ffffff; font-size:20px; font-weight:600;">
                                📩 New Contact Inquiry
                            </h1>
                            <p style="margin:6px 0 0; color:#cfdfe9; font-size:13px;">
                                A new submission has arrived from your website.
                            </p>
                        </td>
                    </tr>

                    {{-- Body --}}
                    <tr>
                        <td style="padding:30px;">

                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                                <tr>
                                    <td style="padding:10px 0; border-bottom:1px solid #eef2f6;">
                                        <p style="margin:0; font-size:12px; color:#888; text-transform:uppercase; letter-spacing:0.5px;">Name</p>
                                        <p style="margin:4px 0 0; font-size:15px; color:#1A1A2E; font-weight:600;">
                                            {{ $contact->name }}
                                        </p>
                                    </td>
                                </tr>

                                <tr>
                                    <td style="padding:10px 0; border-bottom:1px solid #eef2f6;">
                                        <p style="margin:0; font-size:12px; color:#888; text-transform:uppercase; letter-spacing:0.5px;">Email</p>
                                        <p style="margin:4px 0 0; font-size:15px; color:#1A1A2E;">
                                            <a href="mailto:{{ $contact->email }}" style="color:#325F82; text-decoration:none;">
                                                {{ $contact->email }}
                                            </a>
                                        </p>
                                    </td>
                                </tr>

                                <tr>
                                    <td style="padding:10px 0; border-bottom:1px solid #eef2f6;">
                                        <p style="margin:0; font-size:12px; color:#888; text-transform:uppercase; letter-spacing:0.5px;">Phone</p>
                                        <p style="margin:4px 0 0; font-size:15px; color:#1A1A2E;">
                                            {{ $contact->phone ?: '—' }}
                                        </p>
                                    </td>
                                </tr>

                                <tr>
                                    <td style="padding:10px 0; border-bottom:1px solid #eef2f6;">
                                        <p style="margin:0; font-size:12px; color:#888; text-transform:uppercase; letter-spacing:0.5px;">Subject</p>
                                        <p style="margin:4px 0 0; font-size:15px; color:#1A1A2E; font-weight:600;">
                                            {{ $contact->subject ?: 'General Inquiry' }}
                                        </p>
                                    </td>
                                </tr>

                                <tr>
                                    <td style="padding:10px 0; border-bottom:1px solid #eef2f6;">
                                        <p style="margin:0; font-size:12px; color:#888; text-transform:uppercase; letter-spacing:0.5px;">Preferred Move-In Date</p>
                                        <p style="margin:4px 0 0; font-size:15px; color:#1A1A2E;">
                                            {{ $contact->move_in_date
                                                ? \Carbon\Carbon::parse($contact->move_in_date)->format('F j, Y')
                                                : '—' }}
                                        </p>
                                    </td>
                                </tr>
                            </table>

                            {{-- Message box --}}
                            <div style="margin-top:22px; padding:18px; background:#F4F8FB; border-left:4px solid #4A8AB5; border-radius:8px;">
                                <p style="margin:0 0 8px; font-size:12px; color:#888; text-transform:uppercase; letter-spacing:0.5px;">
                                    Message
                                </p>
                                <p style="margin:0; font-size:14px; line-height:1.6; color:#1A1A2E; white-space:pre-wrap;">
{{ $contact->message }}
                                </p>
                            </div>

                            {{-- CTA --}}
                            <div style="margin-top:24px; text-align:center;">
                                <a href="mailto:{{ $contact->email }}?subject=Re: {{ $contact->subject ?? 'Your Inquiry' }}"
                                   style="display:inline-block; background:#325F82; color:#ffffff; text-decoration:none;
                                          padding:12px 28px; border-radius:8px; font-size:14px; font-weight:600;">
                                    Reply to {{ $contact->name }}
                                </a>
                            </div>
                        </td>
                    </tr>

                    {{-- Footer --}}
                    <tr>
                        <td style="background:#F4F8FB; padding:18px 30px; text-align:center; border-top:1px solid #eef2f6;">
                            <p style="margin:0; font-size:12px; color:#888;">
                                Received on {{ $contact->created_at->format('F j, Y \a\t g:i A') }}
                            </p>
                            <p style="margin:6px 0 0; font-size:11px; color:#aaa;">
                                This is an automated notification from your website.
                            </p>
                        </td>
                    </tr>

                </table>

            </td>
        </tr>
    </table>

</body>
</html>