"use client";
import {
  CartProductType,
  Country,
  ProductDataType,
  ProductVariantDataType,
  ShippingDetailsType,
} from "@/lib/types";
import { FC, ReactNode, useEffect, useMemo, useState } from "react";
import ProductSwiper from "./product-swiper";
import ProductInfo, { ProductInfoExtras } from "./product-info/product-info";
import { isProductValidToAdd, updateProductHistory } from "@/lib/utils";
import { useCartStore } from "@/cart-store/useCartStore";
import useFromStore from "@/hooks/useFromStore";
import { setCookie } from "cookies-next";
import ProductPageActions from "./actions";
import ProductDescription from "./product-description";

interface Props {
  productData: ProductDataType;
  children: ReactNode;
  variantSlug: string;
  userCountry: Country;
}

const ProductPageContainer: FC<Props> = ({
  productData,
  variantSlug,
  children,
  userCountry,
}) => {
  const { id, slug, variants } = productData;

  const [variant, setVariant] = useState<ProductVariantDataType>(
    variants.find((v) => v.slug === variantSlug) || variants[0]
  );

  useEffect(() => {
    const variant = variants.find((v) => v.slug === variantSlug);
    if (variant) {
      setVariant(variant);
    }
  }, [variantSlug]);

  const [sizeId, setSizeId] = useState(
    variant.sizes.length === 1 ? variant.sizes[0].id : ""
  );

  const {
    id: variantId,
    images,
    variantName,
    variantImage,
    weight,
    sizes,
  } = variant;

  // useState hook to manage the active image being displayed, initialized to the first image in the array
  const [activeImage, setActiveImage] = useState<{ url: string } | null>(
    images[0]
  );

  // Initialize the default product data for the cart item
  const data: CartProductType = {
    productId: id,
    variantId,
    productSlug: slug,
    variantSlug: variant.slug,
    name: productData.name,
    variantName: variantName,
    image: images[0].url,
    variantImage: variantImage,
    quantity: 1,
    price: 0,
    sizeId: sizeId || "",
    size: "",
    stock: 1,
    weight: weight,
    shippingMethod: "",
    shippingService: "",
    shippingFee: 0,
    extraShippingFee: 0,
    deliveryTimeMin: 0,
    deliveryTimeMax: 0,
    isFreeShipping: false,
  };

  // useState hook to manage the product's state in the cart
  const [productToBeAddedToCart, setProductToBeAddedToCart] =
    useState<CartProductType>(data);

  const { stock } = productToBeAddedToCart;

  // Usestate hook to manage product validity to be added to cart
  const [isProductValid, setIsProductValid] = useState<boolean>(false);

  // Function to handle state changes for the product properties
  const handleChange = (property: keyof CartProductType, value: any) => {
    setProductToBeAddedToCart((prevProduct) => ({
      ...prevProduct,
      [property]: value,
    }));
  };

  // Automatically update the product data in cart whenever `productData` or `variant` changes
  useEffect(() => {
    setProductToBeAddedToCart((prevProduct) => ({
      ...prevProduct,
      productId: id,
      variantId,
      productSlug: slug,
      variantSlug: variant.slug,
      name: productData.name,
      variantName: variantName,
      image: images[0].url,
      variantImage: variantImage,
      stock: variant.sizes.find((s) => s.id === sizeId)?.quantity || 1,
      weight: weight,
    }));
  }, [
    id,
    slug,
    variantSlug,
    variant,
    productData,
    variantName,
    variantImage,
    weight,
    images,
    sizeId,
  ]);

  useEffect(() => {
    const check = isProductValidToAdd(productToBeAddedToCart);
    if (check !== isProductValid) {
      setIsProductValid(check);
    }
  }, [productToBeAddedToCart]);

  // Get the set Cart action to update items in cart
  const setCart = useCartStore((state) => state.setCart);

  const cartItems = useFromStore(useCartStore, (state) => state.cart);

  // Keeping cart state updated
  useEffect(() => {
    const handleStorageChange = (event: StorageEvent) => {
      // Check if the "cart" key was changed in localStorage
      if (event.key === "cart") {
        try {
          const parsedValue = event.newValue
            ? JSON.parse(event.newValue)
            : null;

          // Check if parsedValue and state are valid and then update the cart
          if (
            parsedValue &&
            parsedValue.state &&
            Array.isArray(parsedValue.state.cart)
          ) {
            setCart(parsedValue.state.cart);
          }
        } catch (error) {}
      }
    };

    // Attach the event listener
    window.addEventListener("storage", handleStorageChange);

    // Cleanup the event listener when the component unmounts
    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  // Add product to history
  updateProductHistory(variantId);

  const maxQty = useMemo(() => {
    const search_product = cartItems?.find(
      (p) =>
        p.productId === id && p.variantId === variantId && p.sizeId === sizeId
    );
    return search_product
      ? search_product.stock - search_product.quantity
      : stock;
  }, [cartItems, id, variantId, sizeId, stock]);

  // Set view cookie
  setCookie(`viewedProduct_${id}`, "true", {
    maxAge: 3600,
    path: "/",
  });

  return (
    <div className="grid gap-3 lg:gap-4 lg:grid-cols-[minmax(0,1fr)_310px] xl:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
      <div className="min-w-0 lg:col-start-1 lg:row-start-1">
        <div className="w-full grid gap-3 lg:gap-4 lg:grid-cols-[auto_minmax(0,1fr)] lg:items-start">
          <div className="w-full lg:w-auto lg:shrink-0">
            <ProductSwiper
              images={variant.images}
              activeImage={activeImage || images[0]}
              setActiveImage={setActiveImage}
            />
          </div>
          <div className="w-full min-w-0">
            <ProductInfo
              productData={productData}
              variant={variant}
              variantSlug={variantSlug}
              sizeId={sizeId}
              setSizeId={setSizeId}
              handleChange={handleChange}
              setActiveImage={setActiveImage}
              setVariant={setVariant}
              quantity={productToBeAddedToCart.quantity}
            />
            <ProductInfoExtras keywords={variant.keywords} />
            <ProductDescription
              text={[productData.description, variant.variantDescription || ""]}
            />
          </div>
        </div>
      </div>
      <div className="w-full lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:sticky lg:top-4 lg:self-start z-20 lg:max-h-[calc(100vh-2rem)] lg:overflow-y-auto">
        <ProductPageActions
          freeShipping={productData.freeShipping}
          shippingFeeMethod={productData.shippingFeeMethod}
          store={productData.store}
          userCountry={userCountry}
          weight={variant.weight}
          freeShippingForAllCountries={
            productData.freeShippingForAllCountries
          }
          productToBeAddedToCart={productToBeAddedToCart}
          isProductValid={isProductValid}
          handleChange={handleChange}
          maxQty={maxQty}
          sizeId={sizeId}
          sizes={sizes}
        />
      </div>
      <div className="w-full min-w-0 mt-2 pb-16 lg:col-start-1 lg:row-start-2">
        {children}
      </div>
    </div>
  );
};

export default ProductPageContainer;
