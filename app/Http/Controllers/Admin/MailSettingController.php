<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\MailSetting;
use Illuminate\Http\Request;
use Inertia\Inertia;

class MailSettingController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Mail/Setting', [
            'setting' => MailSetting::current(),
        ]);
    }

    public function update(Request $request)
    {
        $data = $request->validate([
            'status'     => 'required|boolean',
            'send_mails' => 'nullable|array',
            'send_mails.*' => 'email|max:255',
        ]);

        MailSetting::current()->update([
            'status'     => $data['status'],
            'send_mails' => $data['send_mails'] ?? [],
        ]);

        return back()->with('success', 'Mail settings updated.');
    }
}