export interface Product {
    id: number
    title: string
    thumbnail: string
    price: number
    discountPercentage?: number
    rating: number
    brand: string
    category: string
    availabilityStatus: string
    tags?: string[]
    shippingInformation?: string
    reviews?: string[]
}