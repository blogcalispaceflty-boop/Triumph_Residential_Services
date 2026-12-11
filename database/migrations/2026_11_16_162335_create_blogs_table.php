
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('blogs', function (Blueprint $table) {
            $table->id();

            $table->string('title');
            $table->string('slug')->unique();

            $table->text('excerpt')->nullable();

            $table->string('author_name')->nullable();
            $table->text('author_bio')->nullable();
            $table->text('summary')->nullable();

            $table->longText('content');
            $table->longText('original_content')->nullable();

            $table->string('category')->default('general');

            $table->enum('status', [
                'draft',
                'published',
                'scheduled'
            ])->default('draft');

            $table->boolean('featured')->default(false);

            $table->string('banner_image')->nullable();

            $table->json('tags')->nullable();
            $table->json('keys')->nullable();

            $table->integer('views')->default(0);

            $table->timestamp('publish_date')->nullable();

            $table->string('read_time')->nullable();

            $table->string('seo_title')->nullable();
            $table->text('seo_description')->nullable();
            $table->json('seo_keywords')->nullable();

            $table->foreignId('user_id')
                ->constrained('users')
                ->cascadeOnDelete();

            $table->timestamps();
            $table->softDeletes();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('blogs');
    }
};
