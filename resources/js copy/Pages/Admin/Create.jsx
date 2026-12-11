import React, { useState, useEffect, useRef } from 'react';
import BlogAdminLayout from './Layout';
import { useForm } from '@inertiajs/react';
import {
  Image, Upload, X, Loader2, Bold, Italic,
    Underline, Strikethrough, Heading, List, ListOrdered,
    AlignLeft, AlignCenter, AlignRight, Link, Unlink,
    Code, Quote, Palette, Type, Eye, EyeOff, Save,
    Undo, Redo, Minus, Maximize, Minimize
} from 'lucide-react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import Quill from 'quill';
export default function BlogCreate({ blog = null }) {
  const [featuredImagePreview, setFeaturedImagePreview] = useState(null);
  const [galleryPreviews, setGalleryPreviews] = useState([]);
  const [existingGalleryImages, setExistingGalleryImages] = useState([]);
  const [galleryAltText, setGalleryAltText] = useState({});
  const ColorStyle = Quill.import('attributors/style/color');
  const BackgroundStyle = Quill.import('attributors/style/background');
  const [uploading, setUploading] = useState(false);

  // Allow ANY color value (#hex, rgb, etc.)
  ColorStyle.whitelist = null;
  BackgroundStyle.whitelist = null;

  const quillRef = useRef(null);
  Quill.register(ColorStyle, true);
  Quill.register(BackgroundStyle, true);
  const { data, setData, post, put, processing, errors } = useForm({
    title: blog?.title || '',
    slug: blog?.slug || '',
    excerpt: blog?.excerpt || '',
    content: blog?.content || '',
    category: blog?.category || 'general',
    status: blog?.status || 'draft',
    featured_image: null,
    gallery_images: [],
    remove_gallery_images: [],
    meta_title: blog?.meta_title || '',
    meta_description: blog?.meta_description || '',
    tags: blog?.tags || [],
    published_at: blog?.published_at || ''
  });

  // Load existing gallery images
  useEffect(() => {
    if (blog?.images) {
      setExistingGalleryImages(blog.images);
    }
  }, [blog]);

  useEffect(() => {
    if (blog?.featured_image) {
      setFeaturedImagePreview(`/storage/${blog.featured_image}`);
    }
  }, [blog]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData();

    // Append all form data
    Object.keys(data).forEach(key => {
      if (key === 'tags') {
        formData.append(key, JSON.stringify(data[key]));
      } else if (key === 'gallery_images') {
        data[key].forEach((file, index) => {
          formData.append(`gallery_images[${index}]`, file);
        });
      } else if (key === 'remove_gallery_images') {
        data[key].forEach((id, index) => {
          formData.append(`remove_gallery_images[${index}]`, id);
        });
      } else if (data[key] instanceof File) {
        formData.append(key, data[key]);
      } else if (data[key] !== null && data[key] !== undefined) {
        formData.append(key, data[key]);
      }
    });

    // Append gallery alt text
    Object.keys(galleryAltText).forEach(key => {
      formData.append(`gallery_alt_text[${key}]`, galleryAltText[key]);
    });

    if (blog) {
      put(route('admin.blogs.update', blog.id), formData);
    } else {
      post(route('admin.blogs.store'), formData);
    }
  };

  const handleFeaturedImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setData('featured_image', file);
      setFeaturedImagePreview(URL.createObjectURL(file));
    }
  };

  const handleGalleryUpload = (e) => {
    const files = Array.from(e.target.files);
    const newPreviews = files.map(file => ({
      file,
      preview: URL.createObjectURL(file),
      id: Date.now() + Math.random() // Temporary ID for frontend
    }));

    setGalleryPreviews([...galleryPreviews, ...newPreviews]);
    setData('gallery_images', [...data.gallery_images, ...files]);
  };

  const removeGalleryPreview = (index) => {
    setGalleryPreviews(galleryPreviews.filter((_, i) => i !== index));

    const newGalleryImages = [...data.gallery_images];
    newGalleryImages.splice(index, 1);
    setData('gallery_images', newGalleryImages);
  };

  const removeExistingGalleryImage = (id) => {
    setExistingGalleryImages(existingGalleryImages.filter(img => img.id !== id));
    setData('remove_gallery_images', [...data.remove_gallery_images, id]);
  };

  const updateAltText = (id, text) => {
    setGalleryAltText({
      ...galleryAltText,
      [id]: text
    });
  };
    const handleFormat = (format, value = null) => {
        const quill = quillRef.current.getEditor();
        quill.format(format, value);
    };

  const modules = {
    toolbar: {
      container: [
        [{ 'font': [] }],

        [{ 'header': [1, 2, 3, 4, 5, 6, false] }],
        ['bold', 'italic', 'underline', 'strike'],
        [{ 'color': [] }, { 'background': [] }],
        [{ 'script': 'sub' }, { 'script': 'super' }],
        [{ 'align': [] }],
        [{ 'list': 'ordered' }, { 'list': 'bullet' }],
        ['blockquote', 'code-block'],
        ['link', 'image', 'video'],
        ['clean']
      ],
      handlers: {
        // Custom image handler will be set dynamically
      }
    }
  };

  // Custom formats
  const formats = [
    'header', 'font', 'size',
    'bold', 'italic', 'underline', 'strike',
    'color', 'background',
    'script',
    'list', 'bullet', 'indent',
    'align',
    'blockquote', 'code-block',
    'link', 'image', 'video',
    'clean'
  ];
  return (
    <BlogAdminLayout>
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="font-serif text-3xl text-white mb-2">
              {blog ? 'Edit' : 'Create'} <span className="text-[#d4af37]">Blog Post</span>
            </h1>
            <p className="text-white/70">
              {blog ? 'Update your blog post' : 'Create a new blog post'}
            </p>
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              form="blogForm"
              disabled={processing}
              className="bg-gradient-to-r from-[#d4af37] to-[#b8941f] text-white px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center gap-2"
            >
              <Save className="h-4 w-4" />
              {processing ? 'Saving...' : blog ? 'Update Post' : 'Publish Post'}
            </button>
          </div>
        </div>

        <form id="blogForm" onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Title */}
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                <label className="block text-white mb-3 font-medium">Title *</label>
                <input
                  type="text"
                  value={data.title}
                  onChange={e => setData('title', e.target.value)}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-[#d4af37]"
                  placeholder="Enter blog title"
                />
                {errors.title && (
                  <p className="text-red-400 text-sm mt-2">{errors.title}</p>
                )}
              </div>

              {/* Featured Image */}
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                <label className="block text-white mb-3 font-medium">Featured Image</label>
                <div className="border-2 border-dashed border-white/20 rounded-lg p-6 text-center">
                  {featuredImagePreview ? (
                    <div className="relative">
                      <img
                        src={featuredImagePreview}
                        alt="Preview"
                        className="max-h-64 mx-auto rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setData('featured_image', null);
                          setFeaturedImagePreview(null);
                        }}
                        className="absolute top-2 right-2 p-2 bg-red-500 rounded-full hover:bg-red-600"
                      >
                        <X className="h-4 w-4 text-white" />
                      </button>
                    </div>
                  ) : (
                    <>
                      <Upload className="h-12 w-12 text-white/50 mx-auto mb-4" />
                      <p className="text-white/70 mb-2">Drag & drop or click to upload</p>
                      <p className="text-white/50 text-sm">Recommended: 1200x630px (Max 5MB)</p>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFeaturedImageChange}
                        className="hidden"
                        id="featuredImage"
                      />
                      <label
                        htmlFor="featuredImage"
                        className="inline-block mt-4 px-6 py-3 bg-[#d4af37]/20 text-[#d4af37] rounded-lg hover:bg-[#d4af37]/30 cursor-pointer"
                      >
                        Choose Featured Image
                      </label>
                    </>
                  )}
                </div>
                {errors.featured_image && (
                  <p className="text-red-400 text-sm mt-2">{errors.featured_image}</p>
                )}
              </div>

              {/* Content Editor */}
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                <label className="block text-white mb-3 font-medium">Content *</label>
                   <div className="p-3 border-b border-white/10 flex flex-wrap gap-2">
                    {/* Font Size */}
                    <select
                        className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm"
                        onChange={(e) => handleFormat('size', e.target.value)}
                    >
                        <option value="">Size</option>
                        <option value="small">Small</option>
                        <option value="">Normal</option>
                        <option value="large">Large</option>
                        <option value="huge">Huge</option>
                    </select>

                    {/* Headers */}
                    <select
                        className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm"
                        onChange={(e) => handleFormat('header', parseInt(e.target.value) || false)}
                    >
                        <option value="">Headers</option>
                        <option value="1">H1</option>
                        <option value="2">H2</option>
                        <option value="3">H3</option>
                        <option value="4">H4</option>
                        <option value="5">H5</option>
                        <option value="6">H6</option>
                    </select>

                    <div className="w-px h-6 bg-white/10" />

                    {/* Basic Formatting */}
                    <button
                        type="button"
                        onClick={() => handleFormat('bold')}
                        className="p-2 hover:bg-white/10 rounded-lg"
                        title="Bold"
                    >
                        <Bold className="w-4 h-4" />
                    </button>
                    <button
                        type="button"
                        onClick={() => handleFormat('italic')}
                        className="p-2 hover:bg-white/10 rounded-lg"
                        title="Italic"
                    >
                        <Italic className="w-4 h-4" />
                    </button>
                    <button
                        type="button"
                        onClick={() => handleFormat('underline')}
                        className="p-2 hover:bg-white/10 rounded-lg"
                        title="Underline"
                    >
                        <Underline className="w-4 h-4" />
                    </button>

                    <div className="w-px h-6 bg-white/10" />

                    {/* Colors */}
                    <div className="relative group">
                        <input
                            type="color"
                            onChange={(e) => handleFormat('color', e.target.value)}
                            className="w-8 h-8 cursor-pointer bg-transparent opacity-0 absolute inset-0"
                            title="Text Color"
                            id="text-color"
                        />
                        <label htmlFor="text-color" className="p-2 hover:bg-white/10 rounded-lg cursor-pointer block">
                            <Palette className="w-4 h-4" />
                        </label>
                    </div>

                    <div className="w-px h-6 bg-white/10" />

                    {/* Lists */}
                    <button
                        type="button"
                        onClick={() => handleFormat('list', 'bullet')}
                        className="p-2 hover:bg-white/10 rounded-lg"
                        title="Bullet List"
                    >
                        <List className="w-4 h-4" />
                    </button>
                    <button
                        type="button"
                        onClick={() => handleFormat('list', 'ordered')}
                        className="p-2 hover:bg-white/10 rounded-lg"
                        title="Numbered List"
                    >
                        <ListOrdered className="w-4 h-4" />
                    </button>

                    <div className="w-px h-6 bg-white/10" />

                    {/* Alignment */}
                    <button
                        type="button"
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            handleFormat('align', '');
                        }}
                        className="p-2 hover:bg-white/10 rounded-lg"
                        title="Align Left"
                    >
                        <AlignLeft className="w-4 h-4" />
                    </button>
                    <button
                        type="button"
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            handleFormat('align', 'center');
                        }}
                        className="p-2 hover:bg-white/10 rounded-lg"
                        title="Align Center"
                    >
                        <AlignCenter className="w-4 h-4" />
                    </button>
                    <button
                        type="button"
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            handleFormat('align', 'right');
                        }}
                        className="p-2 hover:bg-white/10 rounded-lg"
                        title="Align Right"
                    >
                        <AlignRight className="w-4 h-4" />
                    </button>

                    <div className="w-px h-6 bg-white/10" />

                    {/* Image Upload Button */}
                 

                    {/* Additional Formatting */}
                    <button
                        type="button"
                        onClick={() => handleFormat('blockquote')}
                        className="p-2 hover:bg-white/10 rounded-lg"
                        title="Blockquote"
                    >
                        <Quote className="w-4 h-4" />
                    </button>
                    <button
                        type="button"
                        onClick={() => handleFormat('code-block')}
                        className="p-2 hover:bg-white/10 rounded-lg"
                        title="Code Block"
                    >
                        <Code className="w-4 h-4" />
                    </button>
                </div>
                <div className="bg-white rounded-lg overflow-hidden">

                  <ReactQuill
                    ref={quillRef}
                    theme="snow"
                    value={data.content}
                    onChange={(value) => setData('content', value)}
                    modules={modules}
                    formats={formats}

                    className="bg-white text-gray-800 min-h-[400px]"
                  />
                </div>

                {errors.content && (
                  <p className="text-red-400 text-sm mt-2">{errors.content}</p>
                )}
              </div>

              {/* Gallery Images */}
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                <label className="block text-white mb-3 font-medium">Gallery Images</label>
                <p className="text-white/50 text-sm mb-4">
                  Upload multiple images for your blog post gallery
                </p>

                {/* Existing Gallery Images */}
                {existingGalleryImages.length > 0 && (
                  <div className="mb-6">
                    <h4 className="text-white/70 text-sm mb-3">Existing Gallery Images</h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {existingGalleryImages.map((image) => (
                        <div key={image.id} className="relative group">
                          <img
                            src={`/storage/${image.image_path}`}
                            alt={image.alt_text || 'Gallery image'}
                            className="h-32 w-full object-cover rounded-lg"
                          />
                          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                            <button
                              type="button"
                              onClick={() => removeExistingGalleryImage(image.id)}
                              className="p-2 bg-red-500 rounded-full hover:bg-red-600"
                            >
                              <X className="h-4 w-4 text-white" />
                            </button>
                          </div>
                          <input
                            type="text"
                            placeholder="Alt text"
                            defaultValue={image.alt_text}
                            onChange={(e) => updateAltText(image.id, e.target.value)}
                            className="w-full mt-2 px-2 py-1 bg-white/5 border border-white/10 rounded text-white text-xs"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* New Gallery Images Preview */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  {galleryPreviews.map((image, index) => (
                    <div key={image.id} className="relative">
                      <img
                        src={image.preview}
                        alt={`Gallery preview ${index + 1}`}
                        className="h-32 w-full object-cover rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={() => removeGalleryPreview(index)}
                        className="absolute top-2 right-2 p-2 bg-red-500 rounded-full hover:bg-red-600"
                      >
                        <X className="h-4 w-4 text-white" />
                      </button>
                      <input
                        type="text"
                        placeholder="Alt text"
                        onChange={(e) => updateAltText(image.id, e.target.value)}
                        className="w-full mt-2 px-2 py-1 bg-white/5 border border-white/10 rounded text-white text-xs"
                      />
                    </div>
                  ))}

                  {/* Upload Button */}
                  <label className="h-32 border-2 border-dashed border-white/20 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-[#d4af37] transition-colors">
                    <Upload className="h-8 w-8 text-white/50 mb-2" />
                    <span className="text-white/70 text-sm">Add Images</span>
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleGalleryUpload}
                      className="hidden"
                    />
                  </label>
                </div>
                <p className="text-white/50 text-sm">
                  You can upload multiple images at once. Maximum file size: 5MB per image.
                </p>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Publish Settings */}
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                <h3 className="text-white font-medium mb-4">Publish Settings</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-white/70 text-sm mb-2">Status</label>
                    <select
                      value={data.status}
                      onChange={e => setData('status', e.target.value)}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-[#d4af37]"
                    >
                      <option value="draft">Draft</option>
                      <option value="published">Published</option>
                      <option value="scheduled">Scheduled</option>
                    </select>
                  </div>

                  {data.status === 'scheduled' && (
                    <div>
                      <label className="block text-white/70 text-sm mb-2">Publish Date</label>
                      <input
                        type="datetime-local"
                        value={data.published_at}
                        onChange={e => setData('published_at', e.target.value)}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-[#d4af37]"
                      />
                    </div>
                  )}

                  <div>
                    <label className="block text-white/70 text-sm mb-2">Category *</label>
                    <select
                      value={data.category}
                      onChange={e => setData('category', e.target.value)}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-[#d4af37]"
                    >
                      <option value="general">General</option>
                      <option value="luxury">Luxury Living</option>
                      <option value="tips">Real Estate Tips</option>
                      <option value="market">Market Updates</option>
                      <option value="design">Interior Design</option>
                      <option value="investment">Investment</option>
                    </select>
                    {errors.category && (
                      <p className="text-red-400 text-sm mt-2">{errors.category}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Excerpt */}
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                <h3 className="text-white font-medium mb-4">Excerpt *</h3>
                <textarea
                  value={data.excerpt}
                  onChange={e => setData('excerpt', e.target.value)}
                  rows="4"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-[#d4af37]"
                  placeholder="Brief summary of the blog post (max 500 characters)"
                  maxLength="500"
                />
                <p className="text-white/50 text-sm mt-2">
                  {data.excerpt.length}/500 characters
                </p>
                {errors.excerpt && (
                  <p className="text-red-400 text-sm mt-2">{errors.excerpt}</p>
                )}
              </div>

           
            </div>
          </div>
        </form>
      </div>
    </BlogAdminLayout>
  );
}