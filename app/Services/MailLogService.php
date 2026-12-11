<?php

namespace App\Services;

use App\Models\MailLog;
use App\Models\MailSetting;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class MailLogService
{
    /**
     * @param  string       $mailType   Mailable class short name (e.g. 'ContactFormMail')
     * @param  string|null  $to
     * @param  object|null  $mailable
     * @param  string|null  $contactId
     * @param  string|null  $message    Optional override
     * @param  string|null  $context    Feature/trigger label (e.g. 'Contact Form', 'User Registration')
     */
    public static function sendAndLog(
        string $mailType,
        ?string $to = null,
        $mailable = null,
        ?string $contactId = null,
        ?string $message = null,
        ?string $context = null
    ): void {
        $setting = MailSetting::current();
        // dd($mailable);
        $from    = config('mail.from.address');
        $subject = $mailable->subject ?? null;
        $feature = $context ?? $mailType;   // fallback to mailType if no context given
        // dd($subject);
        // ── Disabled ──
        if (! $setting->status) {
            MailLog::create([
                'mail_type'  => $mailType,
                'status'     => 'disabled',
                'message'    => $message
                    ?? "[{$feature}] Mail sending is disabled. To: " . ($to ?? '-'),
                'from'       => $from,
                'to'         => $to,
                'subject'    => $subject,
                'contact_id' => $contactId,
            ]);
            return;
        }

        // ── No recipient ──
        if (blank($to)) {
            MailLog::create([
                'mail_type'  => $mailType,
                'status'     => 'error',
                'message'    => $message
                    ?? "[{$feature}] No recipient email provided.",
                'from'       => $from,
                'to'         => null,
                'subject'    => $subject,
                'contact_id' => $contactId,
            ]);
            return;
        }

        // ── Send attempt ──
        try {
            Mail::to($to)->send($mailable);

            MailLog::create([
                'mail_type'  => $mailType,
                'status'     => 'success',
                'message'    => $message
                    ?? "[{$feature}] Mail sent successfully to {$to}.",
                'from'       => $from,
                'to'         => $to,
                'subject'    => $subject,
                'contact_id' => $contactId,
            ]);
        } catch (\Throwable $e) {
            Log::error("Mail [{$mailType}] to {$to} failed: " . $e->getMessage());

            MailLog::create([
                'mail_type'  => $mailType,
                'status'     => 'error',
                'message'    => $message
                    ?? "[{$feature}] Send failed: " . $e->getMessage(),
                'from'       => $from,
                'to'         => $to,
                'subject'    => $subject,
                'contact_id' => $contactId,
            ]);
        }
    }
}
// namespace App\Services;

// use App\Models\MailLog;
// use App\Models\MailSetting;
// use Illuminate\Support\Facades\Log;
// use Illuminate\Support\Facades\Mail;

// class MailLogService
// {
//     /**
//      * Send one email safely and always log the result.
//      *
//      * @param  string  $mailType   e.g. 'ContactFormMail'
//      * @param  string  $to
//      * @param  array $maildata  instance of \Illuminate\Mail\Mailable
//      * @param  string|null $contactId
//      */
//     public static function sendAndLog(
//         string $mailType,
//         string $to,
//         array $maildata = [],
//         ?string $contactId = null
//     ): void {
//         $setting = MailSetting::current();

//         // ── If disabled: log as "disabled" and skip sending ──
//         if (! $setting->status) {
//             MailLog::create([
//                 'mail_type'  => $mailType,
//                 'status'     => 'disabled',
//                 'message'    => 'Mail sending is disabled in settings.',
//                 'from'       => config('mail.from.address'),
//                 'to'         => $to,
//                 'subject'    => $maildata['subject'] ?? null,
//                 'contact_id' => $contactId,
//             ]);
//             return;
//         }

//         try {
//             Mail::to($to)->send($mailable);

//             MailLog::create([
//                 'mail_type'  => $mailType,
//                 'status'     => 'success',
//                 'message'    => $maildata['message'],
//                 'from'       => config('mail.from.address'),
//                 'to'         => $to,
//                 'subject'    => $maildata['subject'] ?? null,
//                 'contact_id' => $contactId,
//             ]);
//         } catch (\Throwable $e) {
//             Log::error("Mail [{$mailType}] to {$to} failed: " . $e->getMessage());

//             MailLog::create([
//                 'mail_type'  => $mailType,
//                 'status'     => 'error',
//                 'message'    => $e->getMessage(),
//                 'from'       => config('mail.from.address'),
//                 'to'         => $to,
//                 'subject'    => $maildata['subject'] ?? null,
//                 'contact_id' => $contactId,
//             ]);
//         }
//     }
// }