import { useMemo, useState } from "react";
import { AVAILABILITY_LABELS, isVariantManagerOnly, formatVariantPrice, getProductPrice, getSelectedVariant, productAvailability, type Product } from "../data/catalog";
import RestockRequest from "./RestockRequest";
import { applyProductAvailability, useCatalogAvailability } from "../lib/catalog-availability";
import { productVariantPath } from "../lib/product-variant-url";

export default function ProductCard({ product: cachedProduct, initialSku, appearance = "catalog", promotion }: { product: Product; initialSku?: string; appearance?: "catalog" | "bestseller"; promotion?: string }) {
  const { stock } = useCatalogAvailability();
  const product = useMemo(() => applyProductAvailability(cachedProduct, stock), [cachedProduct, stock]);
  const [selectedSku, setSelectedSku] = useState(initialSku);
  const variantsId = `product-variants-${product.slug}${initialSku ? `-${initialSku}` : ""}`;
  const [variantsExpanded, setExpanded] = useState(false);
  const bestseller = appearance === "bestseller";
  const Heading = bestseller ? "h3" : "h2";
  const variant = getSelectedVariant(product, selectedSku);
  const availability = selectedSku ? variant?.availability ?? productAvailability(product) : productAvailability(product);
  const price = getProductPrice(product, selectedSku);
  const description = product.cardDescription ?? "";
  const productHref = productVariantPath(product, selectedSku);
  const moreVariantsOnDesktop = product.variants.length > 4;
  const moreVariantsOnPhone = product.variants.length > 2;
  const restock = variant && !isVariantManagerOnly(variant) && variant.availability === "preorder" && (product.variants.length === 1 || Boolean(selectedSku));
  const managerOnly = selectedSku ? variant && isVariantManagerOnly(variant) : product.variants.some(isVariantManagerOnly);
  return <article className={bestseller ? "orbea-bestseller-card" : "store-product-card"} data-product-card data-variant-count={product.variants.length}>
    {promotion && <span className="orbea-bestseller-promotion">{promotion}</span>}
    <a className={bestseller ? "orbea-bestseller-image" : "store-product-image"} href={productHref}><img src={variant?.image ?? product.image} srcSet={variant?.imageSrcSet ?? product.imageSrcSet} sizes={bestseller ? "(max-width: 900px) 45vw, 260px" : "(max-width: 900px) calc((100vw - 56px) / 2), (max-width: 1200px) 24vw, 300px"} alt={product.name} loading="lazy" /></a>
    <div className={bestseller ? "orbea-bestseller-copy" : "store-product-card-body"}>
      <p className="store-product-category">{product.category}</p>
      {product.demo && <p className="store-product-card-description">Тестовый экземпляр</p>}
      <Heading><a href={productHref}>{product.name}</a></Heading>
      {!bestseller && description && <p className="store-product-card-description">{description}</p>}
      {product.variants.length > 1 && <>
        <p className="store-product-variant-label">Выберите вариант</p>
        <div id={variantsId} className={`store-product-variant-options${variantsExpanded ? "" : " is-collapsed"}`} role="group" aria-label={`Варианты товара ${product.name}`}>
          {product.variants.map((item) => <button type="button" className={`store-product-variant-choice${item.sku === selectedSku ? " is-selected" : ""}`} aria-label={`${item.label}, ${formatVariantPrice(item)}`} aria-pressed={item.sku === selectedSku} onClick={() => setSelectedSku(item.sku)} key={item.sku}>
            <img src={item.image ?? product.image} srcSet={item.imageSrcSet ?? product.imageSrcSet} sizes="90px" alt="" loading="lazy" />
            <span>{item.label}</span>
          </button>)}
          {moreVariantsOnPhone && <button type="button" className={`store-product-variant-more${moreVariantsOnDesktop ? " is-visible-desktop" : ""} is-visible-phone`} aria-label={variantsExpanded ? "Свернуть варианты" : "Показать ещё варианты"} aria-controls={variantsId} aria-expanded={variantsExpanded} onClick={() => setExpanded(!variantsExpanded)}>
            <span className="store-product-variant-more-count">
              {variantsExpanded ? "−" : <><span className="store-product-variant-more-count-desktop">+{product.variants.length - 4}</span><span className="store-product-variant-more-count-phone">+{product.variants.length - 2}</span></>}
            </span>
            <span className="store-product-variant-more-label">{variantsExpanded ? "Свернуть" : "Ещё"}</span>
          </button>}
        </div>
      </>}
      <span className={`product-availability is-${availability}`} aria-live="polite">{AVAILABILITY_LABELS[availability]}</span>
      {managerOnly && <p className="store-product-card-description">Заказ через менеджера</p>}
      <div className={bestseller ? "store-product-bottom orbea-bestseller-price" : "store-product-bottom"}><strong className={bestseller && price.oldPriceLabel ? "product-sale-price" : undefined}>{price.label}</strong>{price.oldPriceLabel && <del>{price.oldPriceLabel}</del>}</div>
      {variant && <RestockRequest product={product} variant={variant} showTrigger={Boolean(restock)} key={variant.sku} />}
      {!restock && <a className="store-add-button" href={productHref}>Выбрать вариант</a>}
    </div>
  </article>;
}
