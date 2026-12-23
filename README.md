# <img src="docs/about/mark.svg" width="36" height="36" alt="" align="center"> MAI

<!-- film -->
![Ten seconds of MAI: gallons are chosen, then Kaf Water, a pack of ten goes into the cart, the code MAI10 is entered, and the order is placed and gets its number](docs/about/flow-en.gif)

A prototype of one app for ordering water from any company. Its companies are made up.

**[Open it](https://siteq8.github.io/MAI/)** | [How it works](https://siteq8.github.io/MAI/about/en/) | [بالعربية](#بالعربية)
<!-- /film -->

MAI is named after the Kuwaiti word for water, «ماي». It asks what ordering water would be like if every delivery company of Kuwait were in one app: you choose a company, fill a cart and check out. It works on a phone and a desk. The demo account is already typed in, so press the button and you are inside.

> **Sample data.** The companies do not exist and are named after letters of the Arabic alphabet. Their prices, ratings, reviews, delivery times, certificates and offers are made up for the demo. No order is sent, no payment is taken and nothing you type is kept.

## What works

- **Companies**: 10 of them with 58 products, a search by Arabic or English name, and six categories: bottled water, gallons, filters, dispensers, plans and accessories.
- **A company page** with its details and its products, which can be narrowed to one category.
- **The cart**: quantities, removing a product, and the promo code `MAI10` for 10% off.
- **Checkout** with four ways to pay, a summary, and the points the order would earn, 10 for each dinar.
- **Orders and profile**: a sample order on its way, past orders, points and notifications. These screens show fixed samples, so an order you place does not appear in them.
- **Both languages** on every screen, with the layout turned round for each. `?lang=en` in the address opens the English side.

## What it leaves open

- It does not compare prices. To find the cheapest gallon you open the companies one after another.
- The smallest order of a company is shown, and nothing holds you to it.
- Water from two companies in one cart counts as one order, and nothing says who brings it.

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
## The author

MAI is the work of [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait and the author of [Cybersecurity in the Gulf](https://cyberingulf.3li.info/). [My other tools](https://github.3li.info/)

<div dir="rtl">

## بالعربية

<!-- film-ar -->
![عشر ثوان من ماي: يختار القوارير ثم مياه كاف، ويضيف باقة من عشر قوارير، ويكتب رمز الخصم MAI10، ثم يؤكد الطلب فيظهر رقمه](docs/about/flow.gif)

نموذج لتطبيق واحد تطلب منه الماء من أي شركة، وشركاته مختلقة.

**[افتحها](https://siteq8.github.io/MAI/)** | [شرحها](https://siteq8.github.io/MAI/about/)
<!-- /film-ar -->

ماي هو الماء في لهجة الكويت، والنموذج يسأل كيف يكون طلب الماء لو كانت شركات توصيله كلها في تطبيق واحد، تختار الشركة وتملأ السلة ثم تكمل الطلب.

السلة والخصم والحساب فيه تعمل، أما الشركات العشر وأسعارها وتقييماتها وعروضها فمختلقة، وأسماؤها حروف، ولا يرسل منه طلب ولا يؤخذ مبلغ.

ضع شركاتك في الملف `src/companies.js` مكان هذه الشركات، فتتغير كل شاشة.

ماي من عمل [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات في الكويت ومؤلف [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/)، و[هذه بقية أدواتي](https://github.3li.info/ar/).

</div>
<!-- /about -->

## Licence

MIT, see [LICENSE](LICENSE).
