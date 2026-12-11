<?php
// app/Http/Controllers/ContactController.php

namespace App\Http\Controllers;

use App\Http\Requests\ContactRequest;
use App\Mail\ContactFormMail;
use App\Models\MailSetting;
use App\Services\MailLogService;
use App\Models\Contact;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

class ContactController extends Controller
{
    public function store(ContactRequest $request)
    {
        try {
            $contact = Contact::create([
                'name' => $request->name,
                'email' => $request->email,
                'phone' => $request->phone,
                'subject' => $request->subject ?? 'General Inquiry',
                'message' => $request->message,
                'move_in_date' => $request->move_in_date,
            ]);
            //itdev1@navkarservices.com
            // ── Send to every admin email in settings (each logged individually) ──
            $setting = MailSetting::current();
            $recipients = $setting->send_mails ?? [];
            // dd($setting);

            if (empty($recipients)) {
                // Log the "no recipients configured" case
                \App\Models\MailLog::create([
                    'mail_type' => 'ContactFormMail',
                    'status' => 'disabled',
                    'message' => 'No admin recipients configured in mail settings.',
                    'from' => config('mail.from.address'),
                    'to' => null,
                    'subject' => 'Contact Form Submission',
                    'contact_id' => (string) $contact->id,
                ]);
            } else {
                foreach ($recipients as $adminEmail) {
                    // dd('mail');
                    MailLogService::sendAndLog(
                        'ContactFormMail',
                        $adminEmail,
                        new ContactFormMail($contact),
                        (string) $contact->id,
                        // null,
                        $request->message,                             // auto message
                        // 'New Contact Inquiry: ' . ($contact->subject ?? 'General'),
                        'Contact Form'                    // context
                    );
                }
            }
            // ── Confirmation to the user ──
            // MailLogService::sendAndLog(
            //     'UserConfirmation',
            //     $contact->email,
            //     new UserConfirmation($contact),
            //     (string) $contact->id
            // );
            // dd('last');

            // Inertia-friendly response
            return redirect()->back()->with('success', 'Your inquiry has been received!');

        } catch (\Exception $e) {
            Log::error('Contact form submission failed: ' . $e->getMessage());

            return redirect()->back()
                ->withErrors(['message' => 'Something went wrong. Please try again.'])
                ->withInput();
        }
    }

    public function index(Request $request)
    {
        $search = trim($request->input('search', ''));

        $query = Contact::query();
        if ($search !== '') {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%")
                    ->orWhere('phone', 'like', "%{$search}%")
                    ->orWhere('subject', 'like', "%{$search}%")
                    ->orWhere('message', 'like', "%{$search}%");
            });
        }

        $contacts = $query->latest('created_at')->paginate(20)->withQueryString();

        // Global stats (NOT affected by pagination)
        $stats = [
            'total' => Contact::count(),
            'this_month' => Contact::whereMonth('created_at', now()->month)
                ->whereYear('created_at', now()->year)
                ->count(),
            'with_phone' => Contact::whereNotNull('phone')->count(),
        ];

        return Inertia::render('Admin/Contacts/Index', [
            'contacts' => $contacts,
            'filters' => ['search' => $search],
            'stats' => $stats,
        ]);
    }

    public function show(Contact $contact)
    {
        return response()->json($contact);
    }

    public function updateStatus(Contact $contact, Request $request)
    {
        $request->validate([
            'is_read' => 'required|boolean'
        ]);

        $contact->update(['is_read' => $request->is_read]);

        return response()->json(['success' => true]);
    }

    public function destroy(Contact $contact)
    {
        $contact->delete();

        return back()->with('success', 'Contact deleted successfully.');
    }
}