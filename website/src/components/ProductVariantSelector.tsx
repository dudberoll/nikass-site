import { useEffect, useLayoutEffect, useMemo, useState, type MouseEvent } from "react";

import { ESS_SLUG, AVAILABILITY_LABELS, isVariantManagerOnly, displayProductSku, formatPrice, formatVariantPrice, getSelectedVariant, isVariantAddable, type Product } from "../data/catalog";
import { addCartItem, readCart, saveCart } from "../lib/cart";
import { productVariantPath, selectedVariantSku } from "../lib/product-variant-url";
import { productStructuredData, serializeJsonLd } from "../lib/seo";
import RestockRequest from "./RestockRequest";
import ManagerContactDialog from "./ManagerContactDialog";
import { applyProductAvailability, useCatalogAvailability } from "../lib/catalog-availability";

const MAX_QUANTITY = 99;
const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export default function ProductVariantSelector({ product: cachedProduct, initialVariantSku }: { product: Product; initialVariantSku?: string }) {
  const { stock } = useCatalogAvailability();
  const product = useMemo(() => applyProductAvailability(cachedProduct, stock), [cachedProduct, stock]);
  const [sku, setSku] = useState(initialVariantSku ?? product.variants[0]?.sku);
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");
  const variant = getSelectedVariant(product, sku);
  useBrowserLayoutEffect(() => {
    const syncVariantFromUrl = () => {
      setSku(selectedVariantSku(window.location, cachedProduct));
      setQuantity(1);
      setMessage("");
    };
    syncVariantFromUrl();
    window.addEventListener("popstate", syncVariantFromUrl);
    return () => window.removeEventListener("popstate", syncVariantFromUrl);
  }, [cachedProduct]);
  useEffect(() => {
    if (variant) window.dispatchEvent(new CustomEvent("nikass:product-variant-change", { detail: {
      sku: variant.sku,
      displaySku: displayProductSku(product, variant.sku),
      description: product.variantDescriptions?.[variant.sku] || product.description,
      image: variant.image ?? product.image,
      imageSrcSet: variant.imageSrcSet ?? product.imageSrcSet,
      structuredData: serializeJsonLd(productStructuredData(product)),
    } }));
  }, [product, variant?.sku]);
  if (!variant) return <p>Варианты пока не добавлены.</p>;

  function selectVariant(event: MouseEvent<HTMLAnchorElement>, selectedSku: string) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const url = new URL(window.location.href);
    const path = productVariantPath(product, selectedSku);
    if (url.pathname !== path) {
      url.pathname = path;
      url.searchParams.delete("variant");
      window.history.pushState(window.history.state, "", url);
    }
    setSku(selectedSku);
    setQuantity(1);
    setMessage("");
  }

  function add(event: MouseEvent<HTMLButtonElement>) {
    const stored = readCart();
    if (stored.error) return setMessage("Корзина недоступна. Разрешите хранение данных в браузере.");
    const saved = saveCart(addCartItem(stored.items, product, variant.sku, quantity));
    setMessage(saved.error ? "Не удалось сохранить корзину." : `Товар добавлен: ${quantity} шт. `);
    if (!saved.error) window.dispatchEvent(new CustomEvent("nikass:cart-item-added", { detail: { image: variant.image ?? product.image, origin: event.currentTarget } }));
  }

  return <section className="product-variant-selector" aria-labelledby="variant-title">
    {isVariantManagerOnly(variant) && <div className="manager-order-notice" role="note">
      <span className="manager-order-notice-icon" aria-hidden="true">!</span>
      <p className="manager-order-notice-copy"><strong>Заказ через менеджера</strong></p>
    </div>}
    <h2 id="variant-title">Вариант</h2>
    {product.variants.length > 1 && <div className="product-variant-options">
      {product.variants.map((item) => <a href={productVariantPath(product, item.sku)} className={item.sku === variant.sku ? "is-selected" : ""} aria-current={item.sku === variant.sku ? "true" : undefined} onClick={(event) => selectVariant(event, item.sku)} key={item.sku}><span>{item.label}</span><small>{displayProductSku(product, item.sku)}</small><span className="product-variant-option-price"><strong className={item.availability !== "preorder" && item.oldPrice !== undefined && item.oldPrice > item.price ? "product-sale-price" : undefined}>{formatVariantPrice(item)}{item.salesMode === "manager" && item.availability !== "preorder" && <span className="product-variant-tax"> — включая НДС 22%</span>}</strong>{item.availability !== "preorder" && item.oldPrice !== undefined && item.oldPrice > item.price && <del>{formatPrice(item.oldPrice)}</del>}</span></a>)}
      {product.slug === ESS_SLUG && <ManagerContactDialog product={product} variant={variant} wholesale />}
    </div>}
    <div className="product-variant-summary">
      <span>{variant.label} · SKU {displayProductSku(product, variant.sku)}</span>
      <strong className={variant.availability !== "preorder" && variant.oldPrice !== undefined && variant.oldPrice > variant.price ? "product-sale-price" : undefined}>{formatVariantPrice(variant)}</strong>
      {variant.availability !== "preorder" && variant.oldPrice && <del>{formatPrice(variant.oldPrice)}</del>}
      <span className={`product-availability is-${variant.availability}`} aria-live="polite">{AVAILABILITY_LABELS[variant.availability]}</span>
    </div>
    {isVariantManagerOnly(variant)
      ? <div className="manager-contact-action">
        <ManagerContactDialog product={product} variant={variant} large key={variant.sku} />
        {product.category === "Солнечные панели" && <p className="product-seller">Продавец: ООО «Ника»</p>}
      </div>
      : <>
        {product.category === "Солнечные панели" && <p className="product-seller">Продавец: ООО «Ника»</p>}
        <RestockRequest product={product} variant={variant} large showTrigger={variant.availability === "preorder"} key={variant.sku} />
        {variant.availability !== "preorder" && <div className="product-variant-purchase">
      <div className="cart-quantity" role="group" aria-label={`Количество ${product.name}`}>
        <button type="button" aria-label="Уменьшить количество" disabled={quantity <= 1} onClick={() => setQuantity((current) => Math.max(1, current - 1))}>−</button>
        <span aria-live="polite">{quantity}</span>
        <button type="button" aria-label="Увеличить количество" disabled={quantity >= MAX_QUANTITY || !isVariantAddable(variant)} onClick={() => setQuantity((current) => Math.min(MAX_QUANTITY, current + 1))}>+</button>
      </div>
      <button className="store-add-button store-add-button-large" type="button" disabled={!isVariantAddable(variant)} data-cart-stage={isVariantAddable(variant) ? "ready" : "blocked"} onClick={add}>{variant.availability === "unavailable" ? "Недоступен" : "Добавить в корзину"}</button>
    </div>}</>}
    <p className="store-added-note" role="status" aria-live="polite">{message}{message.startsWith("Товар") && <a href="/cart">Открыть корзину</a>}</p>
  </section>;
}
