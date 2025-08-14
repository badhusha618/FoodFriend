import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Link, useLocation } from "wouter";
import { User, LogOut, Calendar, Settings, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const { user, isAuthenticated } = useAuth();
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigation = [
    { name: 'How it works', href: '/#how-it-works' },
    { name: 'Browse Spaces', href: '/search' },
    { name: 'Become a Host', href: '/host/onboarding' },
  ];

  const isActive = (href: string) => {
    if (href.startsWith('/#')) return false; // Skip anchor links for active state
    return location === href || location.startsWith(href);
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50" data-testid="navbar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/">
              <h1 className="text-2xl font-bold text-primary cursor-pointer" data-testid="logo">
                PickFoodPlace
              </h1>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-baseline space-x-8">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`px-3 py-2 text-sm font-medium transition-colors ${
                  isActive(item.href)
                    ? 'text-primary'
                    : 'text-neutral-900 hover:text-primary'
                }`}
                data-testid={`nav-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* Desktop Auth */}
          <div className="hidden md:flex items-center space-x-4">
            {isAuthenticated && user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-10 w-10 rounded-full" data-testid="user-menu">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={user.profileImageUrl || undefined} alt={user.firstName || 'User'} />
                      <AvatarFallback>
                        {user.firstName?.charAt(0) || user.email?.charAt(0) || 'U'}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <div className="flex items-center justify-start gap-2 p-2">
                    <div className="flex flex-col space-y-1 leading-none">
                      <p className="font-medium" data-testid="user-name">
                        {user.firstName} {user.lastName}
                      </p>
                      <p className="w-[200px] truncate text-sm text-muted-foreground" data-testid="user-email">
                        {user.email}
                      </p>
                    </div>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/profile" className="w-full" data-testid="nav-profile">
                      <User className="mr-2 h-4 w-4" />
                      Profile & Bookings
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/host/dashboard" className="w-full" data-testid="nav-host-dashboard">
                      <Calendar className="mr-2 h-4 w-4" />
                      Host Dashboard
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <a href="/api/logout" className="w-full" data-testid="nav-logout">
                      <LogOut className="mr-2 h-4 w-4" />
                      Log out
                    </a>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                <Button variant="ghost" asChild data-testid="nav-login">
                  <a href="/api/login">Log in</a>
                </Button>
                <Button asChild data-testid="nav-signup">
                  <a href="/api/login">Sign up</a>
                </Button>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden" data-testid="mobile-menu">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className={`block px-3 py-2 text-base font-medium transition-colors ${
                    isActive(item.href)
                      ? 'text-primary'
                      : 'text-neutral-900 hover:text-primary'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                  data-testid={`mobile-nav-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {item.name}
                </a>
              ))}
              
              <div className="border-t pt-4 mt-4">
                {isAuthenticated && user ? (
                  <div className="space-y-1">
                    <div className="px-3 py-2">
                      <p className="text-base font-medium text-neutral-900" data-testid="mobile-user-name">
                        {user.firstName} {user.lastName}
                      </p>
                      <p className="text-sm text-gray-600" data-testid="mobile-user-email">{user.email}</p>
                    </div>
                    <Link
                      href="/profile"
                      className="block px-3 py-2 text-base font-medium text-neutral-900 hover:text-primary"
                      onClick={() => setMobileMenuOpen(false)}
                      data-testid="mobile-nav-profile"
                    >
                      Profile & Bookings
                    </Link>
                    <Link
                      href="/host/dashboard"
                      className="block px-3 py-2 text-base font-medium text-neutral-900 hover:text-primary"
                      onClick={() => setMobileMenuOpen(false)}
                      data-testid="mobile-nav-host-dashboard"
                    >
                      Host Dashboard
                    </Link>
                    <a
                      href="/api/logout"
                      className="block px-3 py-2 text-base font-medium text-neutral-900 hover:text-primary"
                      data-testid="mobile-nav-logout"
                    >
                      Log out
                    </a>
                  </div>
                ) : (
                  <div className="space-y-1">
                    <a
                      href="/api/login"
                      className="block px-3 py-2 text-base font-medium text-neutral-900 hover:text-primary"
                      data-testid="mobile-nav-login"
                    >
                      Log in
                    </a>
                    <a
                      href="/api/login"
                      className="block px-3 py-2 text-base font-medium bg-primary text-white rounded-lg mx-3"
                      data-testid="mobile-nav-signup"
                    >
                      Sign up
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
