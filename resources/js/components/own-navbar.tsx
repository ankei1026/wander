import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Link } from '@inertiajs/react';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed top-0 z-50 w-full bg-white shadow-md">
            <div className="container mx-auto flex h-20 items-center justify-between px-4">
                <a href="#" className="text-xl font-bold text-gray-900">
                    <img src="/assets/images/WanderLogo.png" alt="Logo" className="h-14 w-36" />
                </a>

                {/* Desktop Menu */}
                <div className="hidden space-x-6 md:flex justify-center items-center">
                    <a href="/" className="text-gray-700 hover:text-gray-900">
                        Home
                    </a>
                    <a href="/about" className="text-gray-700 hover:text-gray-900">
                        Destinations
                    </a>
                    <a href="/services" className="text-gray-700 hover:text-gray-900">
                        Maps
                    </a>
                    <a href="/contact" className="text-gray-700 hover:text-gray-900">
                        Wishlists
                    </a>
                    <Link href="/login" className="hover:cursor-alias">
                        <Button
                            className="rounded-lg border-1 border-[#EC0001] bg-[#EC0001] px-4 py-3 font-bold text-white transition-colors hover:bg-[#F2F2F2] hover:text-[#EC0001]"
                            style={{ borderRadius: '0.8rem' }}
                        >
                            <span className="hidden sm:block">Login</span>
                        </Button>
                    </Link>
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
                                <a href="#" className="text-gray-700 hover:text-gray-900">
                                    Home
                                </a>
                                <a href="#" className="text-gray-700 hover:text-gray-900">
                                    Destinations
                                </a>
                                <a href="#" className="text-gray-700 hover:text-gray-900">
                                    Maps
                                </a>
                                <a href="#" className="text-gray-700 hover:text-gray-900">
                                    Wishlists
                                </a>
                                <a href="#" className="text-gray-700 hover:text-gray-900">
                                    Login
                                </a>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </nav>
    );
}
