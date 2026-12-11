<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class MailSetting extends Model
{
    protected $guarded = [];

    protected $casts = [
        'status'     => 'boolean',
        'send_mails' => 'array',
    ];

    /** Always return the singleton row (create if missing). */
    public static function current(): self
    {
        return static::firstOrCreate([], ['status' => 1, 'send_mails' => []]);
    }
}