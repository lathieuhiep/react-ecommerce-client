import { Link } from "react-router-dom";

export default function Header() {
    return (
        <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
            <div className="container mx-auto px-4 flex h-16 items-center justify-between">
                <Link to="/" className="text-xl font-bold tracking-tight text-gray-900">
                    MyShop
                </Link>

                <nav className="hidden items-center gap-8 md:flex">
                    <Link to="/" className="text-sm font-medium text-gray-700 hover:text-gray-950">
                        Home
                    </Link>
                    <Link to="/products" className="text-sm font-medium text-gray-700 hover:text-gray-950">
                        Products
                    </Link>
                    <Link to="/cart" className="text-sm font-medium text-gray-700 hover:text-gray-950">
                        Cart
                    </Link>
                </nav>

                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        className="rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    >
                        Search
                    </button>

                    <Link
                        to="/cart"
                        className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
                    >
                        Cart
                    </Link>
                </div>
            </div>
        </header>
    )
}
