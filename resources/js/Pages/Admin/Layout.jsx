import React from 'react';
import { Link, usePage } from '@inertiajs/react';
import { 
  LayoutDashboard, 
  FileText, 
  Image, 
  Settings, 
  LogOut,
  PlusCircle,
  List,
  Edit,
  Home,
  Building2,
  User,
    Mail, // Add this icon
  Phone, // Add this icon
  Users // Add this icon
} from 'lucide-react';

export default function BlogAdminLayout({ children }) {
  const { auth } = usePage().props;
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a]">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-screen w-64 bg-[#0f172a]/90 backdrop-blur-sm border-r border-[#d4af37]/10">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-10">
            <Building2 className="h-8 w-8 text-[#d4af37]" />
            <img src="/triumph-logo.png" alt="Triumph Residential Services" className="h-12 w-auto object-contain" />
          </div>
          
          <div className="mb-8 p-3 bg-[#d4af37]/10 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-[#d4af37]/20 flex items-center justify-center">
                <User className="h-5 w-5 text-[#d4af37]" />
              </div>
              <div>
                <p className="text-white font-medium">{auth.user.name}</p>
                <p className="text-xs text-white/60">Administrator</p>
              </div>
            </div>
          </div>
          
          <nav className="space-y-2">
          
            
            <Link 
              href={route('admin.blogs.index')}
              className="flex items-center gap-3 px-4 py-3 text-white/70 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
            >
              <LayoutDashboard className="h-5 w-5" />
              <span>Blog Dashboard</span>
            </Link>

              <Link 
              href={route('admin.contacts.index')}
              className="flex items-center gap-3 px-4 py-3 text-white/70 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
            >
              <Mail className="h-5 w-5" />
              <span>Contact Submissions</span>
            </Link>
            
            <Link 
              href={route('admin.blogs.create')}
              className="flex items-center gap-3 px-4 py-3 text-white/70 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
            >
              <PlusCircle className="h-5 w-5" />
              <span>Create Blog</span>
            </Link>
           
            
            <Link 
              href="/"
              className="flex items-center gap-3 px-4 py-3 text-white/70 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
            >
              <Home className="h-5 w-5" />
              <span>HomePage</span>
            </Link>
            
            <Link 
              href={route('logout')}
              method="post"
              as="button"
              className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors mt-8"
            >
              <LogOut className="h-5 w-5" />
              <span>Logout</span>
            </Link>
          </nav>
        </div>
      </aside>
      
      {/* Main Content */}
      <main className="ml-64 p-8">
        {children}
      </main>
    </div>
  );
}