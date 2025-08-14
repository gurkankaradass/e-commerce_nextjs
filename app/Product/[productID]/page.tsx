import DetailClient from "@/app/components/Detail/DetailClient";
import { products } from "@/utils/Product";

type DetailProps = {
    productID?: string
}

const Detail = async ({ params }: { params: Promise<DetailProps> }) => {

    const { productID } = await params;

    const product = products.find(product => product.id == productID)

    return (
        <div>
            <DetailClient product={product} />
        </div>
    )
}

export default Detail