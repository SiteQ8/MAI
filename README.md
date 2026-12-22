<!-- logo -->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/about/logo-dark.svg">
    <img src="docs/about/logo.svg" height="84" alt="MAI">
  </picture>
</p>
<!-- /logo -->

# MAI

MAI is named after the Kuwaiti word for water, «ماي». It is a prototype of an app that puts the water delivery companies of Kuwait in one place, so you choose a company, fill a cart, check out and follow the order. It works on a phone and a desk, in Arabic and English.

Try it at [siteq8.github.io/MAI](https://siteq8.github.io/MAI/). The demo account is already typed in, so press the button and you are inside.

<p align="center"><img src="screenshots/en.webp" width="860" alt="Four screens of the app in English: home, a company, the cart and the orders"></p>

> **Sample data.** The companies do not exist and are named after letters of the Arabic alphabet. Their prices, ratings, reviews, delivery times, certificates and offers are made up for the demo. No order is sent, no payment is taken and nothing you type is kept.

## What works

- **Companies**: 10 of them with 58 products, a search by Arabic or English name, and six categories: bottled water, gallons, filters, dispensers, plans and accessories.
- **A company page** with its details and its products, which can be narrowed to one category.
- **The cart**: quantities, removing a product, and the promo code `MAI10` for 10% off.
- **Checkout** with four ways to pay, a summary, and the points the order would earn, 10 for each dinar.
- **Orders and profile**: a sample order on its way, past orders, points and notifications. These screens show fixed samples, so an order you place does not appear in them.
- **Both languages** on every screen, with the layout turned round for each. `?lang=en` in the address opens the English side.

<p align="center"><img src="screenshots/ar.webp" width="860" alt="The same four screens in Arabic"></p>

## Run it

```bash
git clone https://github.com/SiteQ8/MAI.git
cd MAI
npm install
npm run dev        # http://localhost:5173
npm run build      # writes docs/assets/mai.js and docs/assets/mai.css
```

GitHub Pages serves `docs/`. The page itself, `docs/index.html`, is written by hand and the build does not touch it.

| Path | What it holds |
| --- | --- |
| `src/companies.js` | The companies, their products and the sample account, orders and tips |
| `src/words.js` | Every label, in both languages, and the Arabic forms of counted words |
| `src/MAI.jsx` | The screens |
| `src/icons.jsx`, `src/mark.svg` | The drawings |
| `src/mai.css` | The styles |

To put your own companies in, change `src/companies.js` and build. No other file names a company.

<!-- about -->
## About

A prototype, in Arabic and English, of an app that brings the water delivery companies of Kuwait together. You choose a company and a product, then follow the order. It is by [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait. The companies, products and prices all sit in one file, so anyone who builds on it puts their own data in place of the sample and the screens stay as they are.

<div dir="rtl">

## عن الأداة

نموذج بالعربية والإنجليزية لتطبيق يجمع شركات توصيل الماء في الكويت، تختار منه الشركة والمنتج ثم تتابع طلبك.

الأداة من إعداد [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات في الكويت.

الشركات والمنتجات والأسعار كلها في ملف واحد، فمن أراد أن يبني عليه وضع بياناته مكان البيانات التجريبية وبقيت الشاشات كما هي.

</div>
<!-- /about -->

## Licence

MIT, see [LICENSE](LICENSE).
