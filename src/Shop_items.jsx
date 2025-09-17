import { useNavigate } from "react-router-dom";

function Shop_items({ products }) {
    const navigate = useNavigate();

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
            {products.map((product) => (
                <div
                    key={product.id}
                    className="bg-white shadow-md rounded-lg overflow-hidden transition-transform duration-300 hover:scale-105 cursor-pointer"
                    onClick={() => navigate("/product-detail", { state: { product } })}
                >
                    <div className="relative w-full h-[300px] overflow-hidden">
                        <img
                            src={product.img}
                            alt={product.text2}
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="flex flex-col items-center p-4">
                        <p className="text-[#6D6D6D]">{product.text1}</p>
                        <p className="text-[#1E1E1E] font-semibold">{product.text2}</p>
                        <p className="text-[#00b5A5]">{product.text3}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default Shop_items;
