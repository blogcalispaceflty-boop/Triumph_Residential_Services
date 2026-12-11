<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ThemeColor;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;

class ThemeColorController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/ThemeColors/Index', [
            'themes' => ThemeColor::latest('id')->get(),
        ]);
    }

    private function write(callable $callback)
    {
        return DB::transaction(function () use ($callback) {
            $lock = DB::table('theme_color_locks')->where('id', 1)->lockForUpdate()->first();
            if (!$lock) {
                throw new \RuntimeException('Theme lock row is missing. Run migrations.');
            }
            return $callback();
        }, 3);
    }

    private function fail(string $message, string $field = 'theme'): never
    {
        throw ValidationException::withMessages([$field => $message]);
    }

    private function validateTheme(Request $request): array
    {
        $rule = ['required', 'string', 'regex:/^#[0-9A-Fa-f]{6}$/'];
        return $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'primary' => $rule,
            'secondary' => $rule,
            'accent' => $rule,
            'background' => $rule,
            'heading' => $rule,
            'text' => $rule,
            'status' => ['sometimes', 'integer', 'in:0,1'],
        ]);
    }

    public function store(Request $request)
    {
        $data = $this->validateTheme($request);
        $this->write(function () use ($data) {
            $active = ThemeColor::where('status', 0)->exists();
            $data['status'] = (int) ($data['status'] ?? ($active ? 1 : 0));
            if ($data['status'] === 0 && $active) {
                $this->fail('Only one theme can be active. Save as inactive, then use Activate to switch.', 'status');
            }
            if ($data['status'] === 1 && !$active) {
                $this->fail('At least one theme must remain active.', 'status');
            }
            ThemeColor::create($data);
        });
        return back()->with('success', 'Theme created successfully.');
    }

    public function update(Request $request, ThemeColor $themeColor)
    {
        $data = $this->validateTheme($request);
        $this->write(function () use ($data, $themeColor) {
            $theme = ThemeColor::findOrFail($themeColor->id);
            $data['status'] = (int) ($data['status'] ?? $theme->status);
            $otherActive = ThemeColor::where('id', '!=', $theme->id)->where('status', 0)->exists();
            if ($data['status'] === 0 && $otherActive) {
                $this->fail('Only one theme can be active. Use Activate to switch themes.', 'status');
            }
            if ($data['status'] === 1 && !$otherActive) {
                $this->fail('At least one theme must remain active.', 'status');
            }
            $theme->update($data);
        });
        return back()->with('success', 'Theme updated successfully.');
    }

    public function activate(ThemeColor $themeColor)
    {
        $this->write(function () use ($themeColor) {
            $theme = ThemeColor::findOrFail($themeColor->id);
            ThemeColor::where('status', 0)->where('id', '!=', $theme->id)->update(['status' => 1]);
            $theme->update(['status' => 0]);
        });
        return back()->with('success', 'Theme activated successfully.');
    }

    public function destroy(ThemeColor $themeColor)
    {
        $this->write(function () use ($themeColor) {
            $theme = ThemeColor::findOrFail($themeColor->id);
            if (ThemeColor::count() <= 1) {
                $this->fail('At least one theme must remain. You cannot delete the last theme.');
            }
            if ((int) $theme->status === 0) {
                $this->fail('You cannot delete the active theme. Activate another theme first.');
            }
            $theme->delete();
        });
        return back()->with('success', 'Theme deleted successfully.');
    }
}
