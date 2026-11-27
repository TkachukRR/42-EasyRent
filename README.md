# EasyRent

![Preview](docs/preview.png)

Responsive HTML/SCSS markup for EasyRent, a web service for quick and easy sports-equipment rental. The pages were built as ready-made markup for integration into the Blazor framework.

**Live demo:** https://easyrent-service.netlify.app

## Pages

| Page | Live | Contents |
|---|---|---|
| `index.html` | [Home](https://easyrent-service.netlify.app/) | Hero, popular sports, how it works, frequently searched, information |
| `search.html` | [Search](https://easyrent-service.netlify.app/search.html) | Search form, side filter, search results, pop-up |
| `product-page.html` | [Product](https://easyrent-service.netlify.app/product-page.html) | Product gallery, description, specification, ratings and opinions, more products |
| `cart.html` | [Cart](https://easyrent-service.netlify.app/cart.html) | Cart, order summary |

## Features

- **Adaptive layout** with mobile (480px), tablet (768px) and desktop (1024px) breakpoints.
- **Component-based SCSS.** One partial per UI block (`sass/components/`), one entry file per page (`sass/pages/`), and shared variables, breakpoints and helpers (`sass/utils/`).
- **Plain HTML and CSS, no JavaScript.** Ready to drop into Blazor components.
- **WebP images** and an SVG icon sprite (`images/icons.svg`).
- **Compiled CSS** in regular and minified form, with source maps (`css/`).

## Tech stack

- HTML5
- SCSS (compiled to CSS)
- Responsive / adaptive web design

## Getting started

No build tooling or package.json. Open `index.html` in a browser or serve the folder with any static server (the project was developed with VS Code Live Server on port 5502). To change the styles, edit `sass/` and compile it to `css/` with any Sass compiler.

## Project structure

```
├── index.html, search.html, product-page.html, cart.html
├── sass/
│   ├── components/   # UI blocks (header, navigation, product card, popup, …)
│   ├── pages/        # entry file per page
│   └── utils/        # variables, breakpoints, scrollbar, helpers
├── css/              # compiled CSS (+ .min.css and source maps)
└── images/           # WebP images and SVG sprite
```
