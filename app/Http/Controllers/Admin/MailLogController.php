<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\MailLog;
use Illuminate\Http\Request;
use Inertia\Inertia;

class MailLogController extends Controller
{
    public function index(Request $request)
    {
        $search = trim($request->input('search', ''));
        $status = $request->input('status'); // success | error | disabled | null

        $query = MailLog::query()->latest('created_at');

        if ($search !== '') {
            $query->where(function ($q) use ($search) {
                $q->where('mail_type', 'like', "%{$search}%")
                  ->orWhere('to', 'like', "%{$search}%")
                  ->orWhere('from', 'like', "%{$search}%")
                  ->orWhere('subject', 'like', "%{$search}%")
                  ->orWhere('message', 'like', "%{$search}%");
            });
        }

        if (in_array($status, ['success', 'error', 'disabled'])) {
            $query->where('status', $status);
        }

        $logs = $query->paginate(25)->withQueryString();

        return Inertia::render('Admin/Mail/Index', [
            'logs'    => $logs,
            'filters' => ['search' => $search, 'status' => $status],
        ]);
    }

    public function destroy(MailLog $mailLog)
    {
        $mailLog->delete();
        return back()->with('success', 'Log deleted.');
    }
}