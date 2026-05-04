import ProductCard from "../../components/products/ProductCard.tsx";

export default function ProductList() {
    const fakeProducts = [
        {
            id: 1,
            title: 'Test Product',
            price: 100,
            image: 'https://via.placeholder.com/150',
        },
    ]

    return (
        <div className="container mx-auto px-4 py-6">
            <h1 className="text-2xl font-bold mb-6">Products</h1>

            <div className="grid grid-cols-12 gap-6">
                {/* Sidebar */}
                <aside className="col-span-12 md:col-span-3">
                    <div className="border p-4 rounded">
                        Filter Sidebar
                    </div>
                </aside>

                {/* Product Grid */}
                <section className="col-span-12 md:col-span-9">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {fakeProducts.map((p) => (
                            <ProductCard key={p.id} product={p} />
                        ))}
                    </div>
                </section>
            </div>
        </div>
    )
}
