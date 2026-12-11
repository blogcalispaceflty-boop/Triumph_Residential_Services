<?php


namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Contact extends Model
{
    use HasFactory;

    // protected $fillable = [
    //     'name',
    //     'email',
    //     'phone',
    //     'subject',
    //     'message',
    // ];
    protected $guarded=[];

    

    // Accessor to format phone number
    
    public function getFormattedPhoneAttribute()
    {
        if (!$this->phone) return null;
        $phone = preg_replace('/[^0-9]/', '', $this->phone);
        if (strlen($phone) === 9) {
            return '+421 ' . substr($phone, 0, 3) . ' ' . substr($phone, 3, 3) . ' ' . substr($phone, 6, 3);
        }
        return $this->phone;
    }

    // Get interested in as comma separated string
    // public function getInterestedInTextAttribute()
    // {
    //     if (!$this->interested_in || empty($this->interested_in)) {
    //         return 'Not specified';
    //     }
        
    //     $types = [
    //         '3-room' => '3-Room Apartments',
    //         '4-room' => '4-Room Apartments',
    //         'penthouse' => 'Penthouse',
    //         'investment' => 'Investment Opportunity'
    //     ];
        
    //     return collect($this->interested_in)
    //         ->map(fn($item) => $types[$item] ?? $item)
    //         ->implode(', ');
    // }
}