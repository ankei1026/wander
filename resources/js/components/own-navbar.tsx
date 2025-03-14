import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useMobileNavigation } from '@/hooks/use-mobile-navigation';
import { type SharedData } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
    const cleanup = useMobileNavigation();
    const { url } = usePage<SharedData>();
    const { auth } = usePage<SharedData>().props;
    const [isOpen, setIsOpen] = useState(false);

    // Function to determine if a link is active
    const isActive = (path: string) => (url === path ? 'text-red-600 font-bold' : 'text-gray-700 hover:text-gray-900');

    return (
        <nav className="fixed top-0 z-50 w-full bg-white shadow-md">
            <div className="container mx-auto flex h-20 items-center justify-between px-4">
                <a href="#" className="text-xl font-bold text-gray-900">
                    <img src="/assets/images/WanderLogo.png" alt="Logo" className="h-14 w-36" />
                </a>

                {/* Centered Menu */}
                <div className="hidden md:flex md:flex-grow md:items-center md:justify-center md:space-x-6">
                    <Link href="/" className={isActive('/')}>
                        Home
                    </Link>
                    <Link href="/destinations" className={isActive('/destinations')}>
                        Destinations
                    </Link>
                    <Link href="/maps" className={isActive('/maps')}>
                        Maps
                    </Link>
                    <Link href="/contact" className={isActive('/contact')}>
                        Wishlists
                    </Link>
                </div>

                {/* User Menu */}
                <div className="hidden items-center space-x-6 md:flex">
                    {auth.user ? (
                        <DropdownMenu>
                            <DropdownMenuTrigger>
                                <Avatar>
                                    <AvatarImage src={auth.user.avatar} alt={auth.user.name} />
                                    <AvatarFallback>{auth.user.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                                <DropdownMenuItem>{auth.user.name}</DropdownMenuItem>
                                <DropdownMenuItem>
                                    <Link className="block w-full" method="post" href={route('logout')} as="button" onClick={cleanup}>
                                        <LogOut className="mr-2" />
                                        Log out
                                    </Link>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    ) : (
                        <Link href="/login" className="cursor-pointer">
                            <Button
                                className="rounded-lg border-1 border-[#EC0001] bg-[#EC0001] px-4 py-3 font-bold text-white transition-colors hover:bg-white hover:text-[#EC0001]"
                                style={{ borderRadius: '0.8rem' }}
                            >
                                <span className="hidden sm:block">Login</span>
                            </Button>
                        </Link>
                    )}
                </div>

                {/* Mobile Menu Button */}
                <div className="md:hidden">
                    <Sheet>
                        <SheetTrigger>
                            <Button variant="ghost" size="icon" onClick={() => setIsOpen(!isOpen)}>
                                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="left" className="w-64 bg-white p-6">
                            <div className="flex flex-col space-y-4">
                                <Link href="/" className={isActive('/')}>
                                    Home
                                </Link>
                                <Link href="/destinations" className={isActive('/destinations')}>
                                    Destinations
                                </Link>
                                <Link href="/maps" className={isActive('/maps')}>
                                    Maps
                                </Link>
                                <Link href="/contact" className={isActive('/contact')}>
                                    Wishlists
                                </Link>

                                {auth.user ? (
                                    <div className="border-t-1 border-black">
                                        <p className="mt-4">{auth.user.name}</p>
                                        <Link className="text-red-400 font-bold mt-4" method="post" href={route('logout')} as="button" onClick={cleanup}>
                                            Log out
                                        </Link>
                                    </div>
                                ) : (
                                    <Link href="/login" className={isActive('/login')}>
                                        Login
                                    </Link>
                                )}
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </nav>
    );
}
