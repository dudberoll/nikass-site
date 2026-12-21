import assert from "node:assert/strict";
import test from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import CatalogExplorer from "../src/components/CatalogExplorer";
import ProductVariantSelector from "../src/components/ProductVariantSelector";
import ProductCard from "../src/components/ProductCard";
import { createDemoDiscountedProducts, getProductPrice, HERO_CATEGORIES, relatedProducts, selectCatalogProducts, type CatalogApiProduct } from "../src/data/catalog";
import { addCartItem } from "../src/lib/cart";

const regular: CatalogApiProduct = {
  slug: "station", name: "Станция", category: "charging-stations", images: [],
  shortDescription: "", description: "", characteristics: {}, packageContents: [],
  variants: [{ sku: "STATION", label: "Основной вариант", price: 10000, availability: "in-stock" }],
};
const discounted: CatalogApiProduct = {
  ...regular, slug: "station-outlet-1", name: "Станция с царапиной", discounted: true,
  images: ["https://cdn.example.com/station.jpg", "https://cdn.example.com/defect.jpg"],
  characteristics: { Дефекты: "Царапина на корпусе" },
  variants: [{ sku: "STATION-OUTLET-1", label: "Основной вариант", price: 8000, oldPrice: 10000, availability: "in-stock" }],
};

test("shows the supplied ESS previous prices on bestseller cards and selected product pages", () => {
  for (const [slug, sku, price, oldPrice] of [
    ["sistema-hraneniya-energii-ess-5-120-vt-ch-6-2-kvt", "YG5-6.2", 126900, 153800],
    ["sistema-hraneniya-energii-ess-10-240-vt-ch-6-2-kvt", "YG10-6.2", 181300, 212600],
  ] as const) {
    const source = { ...regular, slug, variants: [{ sku, label: "Основной вариант", price, availability: "in-stock" as const }] };
    const product = selectCatalogProducts([source], { [slug]: [] })[0]!;
    for (const markup of [renderToStaticMarkup(<ProductCard product={product} initialSku={sku} appearance="bestseller" />), renderToStaticMarkup(<ProductVariantSelector product={product} initialVariantSku={sku} />)]) {
      assert.match(markup, new RegExp(`<del>${String(oldPrice).slice(0, 3)}\\s${String(oldPrice).slice(3)} ₽</del>`));
    }
    const changed = selectCatalogProducts([{ ...source, variants: [{ ...source.variants[0]!, price: price + 1 }] }], { [slug]: [] })[0]!;
    assert.equal(changed.variants[0]?.oldPrice, undefined);
    const authoritative = selectCatalogProducts([{ ...source, variants: [{ ...source.variants[0]!, oldPrice: oldPrice + 100 }] }], { [slug]: [] })[0]!;
    assert.equal(authoritative.variants[0]?.oldPrice, oldPrice + 100);
  }
});

test("shows each previous price in the variant choices, but not for preorders", () => {
  const product = selectCatalogProducts([{ ...regular, variants: [
    { sku: "SMALL", label: "Меньшая", price: 126900, oldPrice: 153800, availability: "in-stock" },
    { sku: "LARGE", label: "Большая", price: 181300, oldPrice: 212600, availability: "in-stock" },
    { sku: "WAIT", label: "Ожидается", price: 100, oldPrice: 200, availability: "preorder" },
  ] }], { station: [] })[0]!;
  const choices = renderToStaticMarkup(<ProductVariantSelector product={product} />).split('class="product-variant-summary"')[0]!;
  assert.match(choices, /<del>153\s800 ₽<\/del>/);
  assert.match(choices, /<del>212\s600 ₽<\/del>/);
  assert.doesNotMatch(choices, /200 ₽/);
});

test("preorder prices are pending in cards and variant details", () => {
  const product = selectCatalogProducts([{ ...regular, variants: [
    { sku: "WAIT", label: "Ожидается", price: 100, oldPrice: 200, availability: "preorder" },
  ] }], { station: [] })[0]!;
  for (const markup of [
    renderToStaticMarkup(<CatalogExplorer products={[product]} categories={HERO_CATEGORIES} />),
    renderToStaticMarkup(<ProductVariantSelector product={product} />),
    renderToStaticMarkup(<ProductCard product={product} appearance="bestseller" />),
  ]) {
    assert.match(markup, /Цена уточняется/);
    assert.doesNotMatch(markup, /100 ₽|200 ₽|<del>/);
  }
  product.variants.push(
    { sku: "LARGE", label: "Большой", price: 20000, availability: "in-stock" },
    { sku: "READY", label: "Есть", price: 10000, availability: "in-stock" },
  );
  assert.equal(getProductPrice(product).label, "от 10\u00a0000 ₽");
  const mixed = renderToStaticMarkup(<CatalogExplorer products={[product]} categories={HERO_CATEGORIES} />);
  assert.match(mixed, /от 10\s000 ₽/);
  assert.doesNotMatch(mixed, /от 100 ₽|200 ₽|<del>/);
  assert.equal(getProductPrice(product, "WAIT").label, "Цена уточняется");
  assert.equal(getProductPrice(product, "READY").label, "10\u00a0000 ₽");
});

test("includes separate discounted stock outside the regular allow-list and adds available variants", () => {
  const products = selectCatalogProducts([regular, discounted, { ...regular, slug: "legacy" }], { station: [] });
  assert.deepEqual(products.map(({ slug }) => slug), ["station", "station-outlet-1"]);
  assert.equal(products[1]?.defectDescription, "Царапина на корпусе");
  assert.deepEqual(products[1]?.images, discounted.images);
  assert.deepEqual(relatedProducts(products[0]!, products), []);
  const cart = products.reduce((items, product) => addCartItem(items, product, product.variants[0]!.sku), [] as ReturnType<typeof addCartItem>);
  assert.equal(cart.length, 2);
  const markup = renderToStaticMarkup(<CatalogExplorer products={[products[1]!]} categories={HERO_CATEGORIES} discounted />);
  assert.doesNotMatch(markup, /aria-label="Категории товаров"/);
  assert.doesNotMatch(markup, /href="\/discounted"/);
  const regularMarkup = renderToStaticMarkup(<CatalogExplorer products={[products[0]!]} categories={HERO_CATEGORIES} />);
  assert.match(regularMarkup, />Все товары<\/a>/);
  assert.match(regularMarkup, /href="\/discounted">Уценённые товары<\/a>/);
  assert.match(markup, /<del>10\s000 ₽<\/del>/);
  assert.match(markup, /8\s000 ₽/);
});

test("empty discounted catalog explains that offers have not been added yet", () => {
  const markup = renderToStaticMarkup(<CatalogExplorer products={[]} categories={HERO_CATEGORIES} discounted />);
  assert.match(markup, /Уценённых товаров пока нет/);
  assert.match(markup, /Поиск по каталогу/);
  assert.match(markup, /Сортировка товаров/);
});

test("creates one independent demo variant per regular card in every category without changing originals", () => {
  const originals = HERO_CATEGORIES.map(({ category }, index) => ({
    ...selectCatalogProducts([regular], { station: [] })[0]!, slug: `model-${index}`, category,
    variants: [
      { sku: `OFF-${index}`, label: "Недоступный", price: 12000, availability: "unavailable" as const },
      { sku: `ON-${index}`, image: `https://cdn.example.com/selected-${index}.png`, sourceSlug: `source-${index}`, label: "300 Вт", price: 10000, availability: "in-stock" as const },
    ],
    variantCharacteristics: { [`ON-${index}`]: "Мощность: 300 Вт" },
  }));
  const before = structuredClone(originals);
  const demos = createDemoDiscountedProducts(originals);
  assert.equal(demos.length, HERO_CATEGORIES.length);
  assert.deepEqual(demos.map(({ category }) => category), HERO_CATEGORIES.map(({ category }) => category));
  for (const [index, demo] of demos.entries()) {
    assert.equal(demo.demo, true);
    assert.equal(demo.discounted, true);
    assert.equal(demo.variants.length, 1);
    assert.equal(demo.variants[0]?.label, "300 Вт");
    assert.equal(demo.variants[0]?.price, 8000);
    assert.equal(demo.variants[0]?.oldPrice, 10000);
    assert.equal(demo.variants[0]?.sourceSlug, demo.slug);
    assert.notEqual(demo.variants[0]?.sku, originals[index]?.variants[1]?.sku);
    assert.equal(demo.characteristics, "Мощность: 300 Вт");
    assert.equal(demo.image, originals[index]?.variants[1]?.image);
    assert.deepEqual(demo.images, [demo.image]);
    const cart = addCartItem(addCartItem([], originals[index]!, `ON-${index}`), demo, demo.sku);
    assert.equal(cart.length, 2);
    assert.equal(cart[1]?.variantSku, demo.sku);
  }
  assert.deepEqual(originals, before);
  assert.deepEqual(createDemoDiscountedProducts(demos), []);
});
