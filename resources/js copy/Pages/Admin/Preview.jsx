// Blogs/Admin/Preview.jsx
import React from 'react';
import BlogAdminLayout from './Layout';
import { Link, usePage } from '@inertiajs/react';
import { 
  Calendar, 
  User, 
  Eye, 
  Clock, 
  Tag, 
  Share2,
  Bookmark,
  ArrowLeft,
  Edit2,
  Globe,
  Lock,
  Image as ImageIcon,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

export default function BlogPreview({ blog, is_preview }) {
  const { auth } = usePage().props;
  const [currentImageIndex, setCurrentImageIndex] = React.useState(0);
  
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === blog.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? blog.images.length - 1 : prev - 1
    );
  };

  return (
    <BlogAdminLayout>
      <div className="max-w-4xl mx-auto">
        {/* Preview Banner */}
        <div className="mb-8 p-6 bg-gradient-to-r from-yellow-500/10 to-yellow-500/5 border border-yellow-500/20 rounded-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-yellow-500/20 rounded-lg">
                <Eye className="h-6 w-6 text-yellow-400" />
              </div>
              <div>
                <h3 className="text-white font-medium">Preview Mode</h3>
                <p className="text-white/70 text-sm">
                  This is a preview of how your blog will look when published. 
                  {blog.status === 'draft' && ' This post is currently in draft mode.'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                blog.status === 'published' 
                  ? 'bg-green-500/20 text-green-400'
                  : blog.status === 'draft'
                  ? 'bg-yellow-500/20 text-yellow-400'
                  : 'bg-blue-500/20 text-blue-400'
              }`}>
                {blog.status === 'draft' ? (
                  <span className="flex items-center gap-2">
                    <Lock className="h-3 w-3" />
                    Draft
                  </span>
                ) : blog.status.charAt(0).toUpperCase() + blog.status.slice(1)}
              </span>
            </div>
          </div>
        </div>

        {/* Action Bar */}
        <div className="flex items-center justify-between mb-8">
          <Link
            href={route('admin.blogs.index')}
            className="flex items-center gap-2 text-white/70 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Blogs
          </Link>
          
          <div className="flex items-center gap-3">
            <Link
              href={route('admin.blogs.edit', blog.id)}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#d4af37] to-[#b8941f] text-white rounded-lg hover:opacity-90 transition-opacity"
            >
              <Edit2 className="h-4 w-4" />
              Edit Post
            </Link>
          </div>
        </div>

        {/* Blog Content */}
        <article className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden">
          {/* Featured Image */}
          {blog.featured_image && (
            <div className="relative h-96 overflow-hidden">
              <img 
                src={`/storage/${blog.featured_image}`}
                alt={blog.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8">
                <div className="max-w-3xl mx-auto">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="px-3 py-1 bg-[#d4af37] text-white rounded-full text-sm font-medium">
                      {blog.category}
                    </span>
                    <span className="text-white/70 text-sm flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {Math.ceil(blog.content.split(' ').length / 200)} min read
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="p-8">
            {/* Blog Header */}
            <div className="mb-8">
              <h1 className="font-serif text-4xl md:text-5xl text-white mb-6">
                {blog.title}
              </h1>
              
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-gradient-to-r from-[#d4af37] to-[#b8941f] flex items-center justify-center">
                      <User className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="text-white font-medium">{auth.user.name}</p>
                      <p className="text-white/50 text-sm">Author</p>
                    </div>
                  </div>
                  
                  <div className="h-8 w-px bg-white/20"></div>
                  
                  <div className="flex items-center gap-2 text-white/70">
                    <Calendar className="h-4 w-4" />
                    <span>{formatDate(blog.created_at)}</span>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <p className="text-white text-2xl font-serif">{blog.views || 0}</p>
                    <p className="text-white/50 text-sm">Views</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Excerpt */}
            {blog.excerpt && (
              <div className="mb-8 p-6 bg-gradient-to-r from-white/5 to-transparent border-l-4 border-[#d4af37] rounded-r-lg">
                <p className="text-xl text-white/80 italic">"{blog.excerpt}"</p>
              </div>
            )}

            {/* Gallery Images */}
            {blog.images && blog.images.length > 0 && (
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-white font-medium flex items-center gap-2">
                    <ImageIcon className="h-5 w-5 text-[#d4af37]" />
                    Gallery ({blog.images.length} images)
                  </h3>
                  
                  {blog.images.length > 1 && (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={prevImage}
                        className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                      >
                        <ChevronLeft className="h-5 w-5 text-white" />
                      </button>
                      <span className="text-white/70 text-sm">
                        {currentImageIndex + 1} / {blog.images.length}
                      </span>
                      <button
                        onClick={nextImage}
                        className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                      >
                        <ChevronRight className="h-5 w-5 text-white" />
                      </button>
                    </div>
                  )}
                </div>
                
                <div className="relative h-96 rounded-xl overflow-hidden mb-4">
                  <img 
                    src={`/storage/${blog.images[currentImageIndex]?.image_path}`}
                    alt={blog.images[currentImageIndex]?.alt_text || `Gallery image ${currentImageIndex + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {blog.images.length > 1 && (
                  <div className="grid grid-cols-4 gap-2">
                    {blog.images.map((image, index) => (
                      <button
                        key={image.id}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`relative h-20 rounded-lg overflow-hidden transition-all ${
                          index === currentImageIndex 
                            ? 'ring-2 ring-[#d4af37]' 
                            : 'opacity-50 hover:opacity-100'
                        }`}
                      >
                        <img 
                          src={`/storage/${image.image_path}`}
                          alt={image.alt_text || `Thumbnail ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Blog Content */}
            <div className="prose prose-lg prose-invert max-w-none mb-8">
              <div 
                className="text-white/80 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: blog.content }}
              />
            </div>

            {/* Tags */}
            {blog.tags && blog.tags.length > 0 && (
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-4">
                  <Tag className="h-5 w-5 text-[#d4af37]" />
                  <h3 className="text-white font-medium">Tags</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {blog.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-white/10 text-white/70 rounded-full text-sm hover:bg-white/20 transition-colors cursor-pointer"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Admin Info Panel */}
            <div className="mt-12 p-6 bg-gradient-to-r from-white/5 to-transparent border border-white/10 rounded-xl">
              <h3 className="text-white font-medium mb-4 flex items-center gap-2">
                <Eye className="h-5 w-5 text-[#d4af37]" />
                Admin Information
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-white/70 text-sm mb-2">SEO Settings</h4>
                  <div className="space-y-3">
                    <div>
                      <p className="text-white/50 text-xs">Meta Title</p>
                      <p className="text-white">{blog.meta_title || 'Not set'}</p>
                    </div>
                    <div>
                      <p className="text-white/50 text-xs">Meta Description</p>
                      <p className="text-white">{blog.meta_description || 'Not set'}</p>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="text-white/70 text-sm mb-2">Post Details</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-white/50">Status</span>
                      <span className={`px-2 py-1 rounded text-xs ${
                        blog.status === 'published' 
                          ? 'bg-green-500/20 text-green-400'
                          : blog.status === 'draft'
                          ? 'bg-yellow-500/20 text-yellow-400'
                          : 'bg-blue-500/20 text-blue-400'
                      }`}>
                        {blog.status}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-white/50">Created</span>
                      <span className="text-white">{formatDate(blog.created_at)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-white/50">Last Updated</span>
                      <span className="text-white">{formatDate(blog.updated_at)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-white/50">Visibility</span>
                      <span className="text-white flex items-center gap-1">
                        {blog.status === 'draft' ? (
                          <>
                            <Lock className="h-3 w-3" />
                            Private (Admin Only)
                          </>
                        ) : (
                          <>
                            <Globe className="h-3 w-3" />
                            Public
                          </>
                        )}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* Action Buttons at Bottom */}
        <div className="flex items-center justify-between mt-8 pt-8 border-t border-white/10">
          <div className="text-white/50 text-sm">
            Preview generated on {new Date().toLocaleDateString()}
          </div>
          
          <div className="flex items-center gap-4">
            <Link
              href={`/blog/${blog.slug}`}
              target="_blank"
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                blog.status === 'published'
                  ? 'bg-green-500/20 text-green-400 hover:bg-green-500/30'
                  : 'bg-gray-500/20 text-gray-400 cursor-not-allowed'
              }`}
              title={blog.status !== 'published' ? 'Publish the post first to view live' : ''}
            >
              {blog.status === 'published' ? 'View Live' : 'Not Published Yet'}
            </Link>
            
            <button className="px-6 py-3 bg-gradient-to-r from-[#d4af37] to-[#b8941f] text-white rounded-lg font-medium hover:opacity-90 transition-opacity">
              {blog.status === 'draft' ? 'Publish Now' : 'Update Post'}
            </button>
          </div>
        </div>
      </div>
    </BlogAdminLayout>
  );
}