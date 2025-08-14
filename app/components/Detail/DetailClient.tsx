"use client"

import PageContainer from "../Containers/PageContainer"

const DetailClient = ({ product }: { product: any }) => {
    return (
        <div className="my-10">
            <PageContainer>
                {product?.name}
            </PageContainer>
        </div>
    )
}

export default DetailClient