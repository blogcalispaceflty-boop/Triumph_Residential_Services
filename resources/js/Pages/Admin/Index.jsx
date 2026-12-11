import React, { useState } from 'react';
import BlogAdminLayout from './Layout';
import { Link, usePage, useForm } from '@inertiajs/react';
import {
  Search,
  Filter,
  MoreVertical,
  Eye,
  Edit2,
  Trash2,
  Calendar,
  User,
  TrendingUp,
  FileText,
  PlusCircle,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight
} from 'lucide-react';
import ConfirmModal from '@/Components/ConfirmModal';
export default function BlogAdminIndex({ blogs }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBlogs, setSelectedBlogs] = useState([]);
  const { delete: destroy } = useForm();
    const [showConfirm, setShowConfirm] = useState(false);
  const [commentToDelete, setCommentToDelete] = useState(null);
  // Extract blogs data from pagination object
  const blogData = blogs.data || blogs || [];

  // Filter blogs based on search term
  const filteredBlogs = blogData.filter(blog =>
    blog?.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    blog?.category?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (id) => {
   
   if (!commentToDelete) return;
      destroy(route('admin.blogs.destroy', commentToDelete));
    
  };

  const formatDate = (date) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Pagination helper functions
  const renderPaginationLinks = () => {
    if (!blogs.links) return null;

    return blogs.links.map((link, index) => (
      <Link
        key={index}
        href={link.url || '#'}
        preserveScroll
        className={`px-3 py-2 rounded-lg transition-colors ${link.active
            ? 'bg-[#d4af37] text-white'
            : 'bg-white/5 text-white/70 hover:bg-white/10'
          } ${!link.url ? 'opacity-50 cursor-not-allowed' : ''}`}
        dangerouslySetInnerHTML={{ __html: link.label }}
      />
    ));
  };

  return (
    <BlogAdminLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="font-serif text-3xl text-white mb-2">
              Blog <span className="text-[#d4af37]">Management</span>
            </h1>
            <p className="text-white/70">Manage all your blog posts and content</p>
          </div>

          <Link
            href={route('admin.blogs.create')}
            className="bg-gradient-to-r from-[#d4af37] to-[#b8941f] text-white px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity flex items-center gap-2"
          >
            <PlusCircle className="h-5 w-5" />
            Create New Post
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/70 text-sm">Total Posts</p>
                <p className="text-3xl font-serif text-white mt-2">
                  {blogs.meta?.total || blogData.length || 0}
                </p>
              </div>
              <FileText className="h-10 w-10 text-[#d4af37]" />
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/70 text-sm">Published</p>
                <p className="text-3xl font-serif text-white mt-2">
                  {blogData.filter(b => b?.status === 'published').length}
                </p>
              </div>
              <Eye className="h-10 w-10 text-green-400" />
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/70 text-sm">Drafts</p>
                <p className="text-3xl font-serif text-white mt-2">
                  {blogData.filter(b => b?.status === 'draft').length}
                </p>
              </div>
              <Edit2 className="h-10 w-10 text-yellow-400" />
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/70 text-sm">Total Views</p>
                <p className="text-3xl font-serif text-white mt-2">
                  {blogData.reduce((sum, blog) => sum + (blog?.views || 0), 0)}
                </p>
              </div>
              <TrendingUp className="h-10 w-10 text-blue-400" />
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/50 h-5 w-5" />
            <input
              type="text"
              placeholder="Search blogs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-[#d4af37]"
            />
          </div>

          <select className="px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-[#d4af37]">
            <option value="">All Categories</option>
            <option value="luxury">Luxury Living</option>
            <option value="tips">Real Estate Tips</option>
            <option value="market">Market Updates</option>
          </select>

          <select className="px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-[#d4af37]">
            <option value="">All Status</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
        </div>

        {/* Blogs Table */}
        <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 overflow-hidden mb-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="py-4 px-6 text-left">
                    <input
                      type="checkbox"
                      className="rounded border-white/30 bg-white/5"
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedBlogs(blogData.map(blog => blog.id));
                        } else {
                          setSelectedBlogs([]);
                        }
                      }}
                    />
                  </th>
                  <th className="py-4 px-6 text-left text-white/70 font-medium">Title</th>
                  <th className="py-4 px-6 text-left text-white/70 font-medium">Category</th>
                  <th className="py-4 px-6 text-left text-white/70 font-medium">Status</th>
                  <th className="py-4 px-6 text-left text-white/70 font-medium">Date</th>
                  <th className="py-4 px-6 text-left text-white/70 font-medium">Views</th>
                  <th className="py-4 px-6 text-left text-white/70 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredBlogs.length > 0 ? (
                  filteredBlogs.map((blog) => (
                    <tr key={blog.id} className="border-b border-white/5 hover:bg-white/5">
                      <td className="py-4 px-6">
                        <input
                          type="checkbox"
                          checked={selectedBlogs.includes(blog.id)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedBlogs([...selectedBlogs, blog.id]);
                            } else {
                              setSelectedBlogs(selectedBlogs.filter(id => id !== blog.id));
                            }
                          }}
                          className="rounded border-white/30 bg-white/5"
                        />
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-4">
                          <div className="h-12 w-12 rounded-lg bg-white/5 overflow-hidden">
                            {blog.featured_image ? (
                              <img
                                src={`/storage/${blog.featured_image}`}
                                alt={blog.title}
                                className="h-full w-full object-cover"
                                onError={(e) => {
                                  e.target.src = 'https://via.placeholder.com/100?text=No+Image';
                                }}
                              />
                            ) : (
                              <div className="h-full w-full bg-gradient-to-br from-[#d4af37]/20 to-transparent flex items-center justify-center">
                                <FileText className="h-6 w-6 text-[#d4af37]/50" />
                              </div>
                            )}
                          </div>
                          <div>
                            <p className="text-white font-medium">{blog.title || 'Untitled'}</p>
                            <p className="text-sm text-white/50 truncate max-w-xs">
                              {blog.excerpt || 'No excerpt provided'}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#d4af37]/20 text-[#d4af37]">
                          {blog.category || 'Uncategorized'}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${blog.status === 'published'
                            ? 'bg-green-500/20 text-green-400'
                            : blog.status === 'draft'
                              ? 'bg-yellow-500/20 text-yellow-400'
                              : 'bg-blue-500/20 text-blue-400'
                          }`}>
                          {blog.status ? blog.status.charAt(0).toUpperCase() + blog.status.slice(1) : 'Draft'}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-white/70">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          {formatDate(blog.created_at)}
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-2 text-white">
                         
                          {blog.views || 0}
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <Link
                            href={route('admin.blogs.edit', blog.id)}
                            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                            title="Edit"
                          >
                            <Edit2 className="h-4 w-4 text-blue-400" />
                          </Link>
                          <Link
                            href={`/blog/${blog.slug}`}
                            target="_blank"
                            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                            title="Preview"
                          >
                            <Link
                            href={route('admin.blogs.preview', blog.id)}
                            className=" hover:bg-white/10 rounded-lg transition-colors"
                            title="Preview"
                          >
                            <Eye className="h-4 w-4 text-purple-400" />
                          </Link>
                          </Link>
                          <button
                         onClick={() => {
                                  setCommentToDelete(blog.id);
                                  setShowConfirm(true);
                                }}
                            className="p-2 hover:bg-red-500/10 rounded-lg transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="h-4 w-4 text-red-400" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="py-8 px-6 text-center">
                      <div className="flex flex-col items-center justify-center">
                        <FileText className="h-12 w-12 text-white/20 mb-4" />
                        <p className="text-white/70">No blog posts found</p>
                        {searchTerm && (
                          <p className="text-white/50 text-sm mt-1">
                            Try a different search term
                          </p>
                        )}
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Bulk Actions and Pagination */}
        {selectedBlogs.length > 0 && (
          <div className="flex items-center justify-between mb-6 p-4 bg-white/5 rounded-lg">
            <div className="text-white">
              {selectedBlogs.length} blog(s) selected
            </div>
            <div className="flex gap-3">
              <button className="px-4 py-2 bg-green-500/20 text-green-400 rounded-lg hover:bg-green-500/30">
                Publish Selected
              </button>
              <button className="px-4 py-2 bg-yellow-500/20 text-yellow-400 rounded-lg hover:bg-yellow-500/30">
                Move to Draft
              </button>
              <button className="px-4 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30">
                Delete Selected
              </button>
            </div>
          </div>
        )}

        {/* Pagination */}
        {blogs.links && blogs.links.length > 3 && (
          <div className="flex items-center justify-between">
            <div className="text-white/70 text-sm">
              Showing {blogs.meta?.from || 1} to {blogs.meta?.to || blogData.length} of {blogs.meta?.total || blogData.length} results
            </div>
            <div className="flex items-center gap-2">
              {renderPaginationLinks()}
            </div>
          </div>
        )}
      </div>
       <ConfirmModal
                show={showConfirm}
                title="Delete Blog Post"
                message="This blog post will be permanently deleted. This action cannot be undone."
                confirmText="Delete"
                cancelText="Cancel"
                danger
                onConfirm={handleDelete}
                onClose={() => setShowConfirm(false)}
              />
    </BlogAdminLayout>
  );
}