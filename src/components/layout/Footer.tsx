import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <footer className="border-t border-gray-200 bg-gray-50">
            <div className="container mx-auto px-4 py-10 grid gap-8 md:grid-cols-3">
                <div>
                    <h2 className="text-lg font-bold tracking-tight text-gray-900">MyShop</h2>
                    <p className="mt-3 max-w-sm text-sm leading-6 text-gray-600">
                        Quality products, simple shopping, and reliable service for everyday needs.
                    </p>
                </div>

                <div>
                    <h3 className="text-sm font-semibold text-gray-900">Shop</h3>
                    <ul className="mt-4 space-y-3 text-sm text-gray-600">
                        <li>
                            <Link to="/products" className="hover:text-gray-950">Products</Link>
                        </li>
                        <li>
                            <Link to="/cart" className="hover:text-gray-950">Cart</Link>
                        </li>
                        <li>
                            <Link to="/" className="hover:text-gray-950">Home</Link>
                        </li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-sm font-semibold text-gray-900">Support</h3>
                    <ul className="mt-4 space-y-3 text-sm text-gray-600">
                        <li>Shipping information</li>
                        <li>Returns and exchanges</li>
                        <li>Customer support</li>
                    </ul>
                </div>
            </div>

            <div className="border-t border-gray-200 py-5 text-center text-sm text-gray-500">
                <div className="container mx-auto px-4">
                    Copyright 2026 MyShop by La Khac Diep
                </div>
            </div>
        </footer>
    )
}
