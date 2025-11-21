// Product
export interface Dimensions {
    width: number;
    height: number;
    depth: number;
}
  
export interface Review {
    rating: number;
    comment: string;
    date: string;
    reviewerName: string;
    reviewerEmail: string;
}
  
export interface Product {
    id: number;
    title: string;
    description: string;
    price: number;
    discountPercentage: number;
    rating: number;
    stock: number;
    tags: string[];
    brand: string;
    category: string;
    sku?: string;
    weight?: number;
    dimensions?: Dimensions;
    warrantyInformation?: string;
    shippingInformation?: string;
    availabilityStatus?: string;
    reviews?: Review[];
    returnPolicy?: string;
    minimumOrderQuantity?: number;
    meta?: {
      createdAt?: string;
      updatedAt?: string;
      barcode?: string;
      qrCode?: string;
    };
    thumbnail?: string;
    images?: string[];
}
  
export interface ProductsResponse {
    products: Product[];
    total: number;
    skip: number;
    limit: number;
}



// Cart
export interface ProductInCart {
    id: number,
    title: string,
    price: number,
    quantity: number,
    total: number,
    discountPercentage: number,
    discountedTotal: number,
    thumbnail: string
}

export interface CartItem {
    id: number,
    products: ProductInCart[]
    total: number,
    discountedTotal: number,
    userId: number,
    totalProducts: number,
    totalQuantity: number
}