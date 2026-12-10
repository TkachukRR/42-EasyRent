// pa11y-ci configuration: WCAG 2.2 AA with axe-core and HTML_CodeSniffer,
// against the four pages served locally. CHROME_PATH lets CI reuse the
// browser preinstalled on the runner.
const base = process.env.PA11Y_BASE_URL ?? 'http://localhost:8080';

module.exports = {
  defaults: {
    standard: 'WCAG2AA',
    runners: ['axe', 'htmlcs'],
    timeout: 30000,
    // axe "incomplete" results (it could not compute the colors, e.g. text
    // over photos) are reported as warnings; confirmed violations stay errors.
    levelCapWhenNeedsReview: 'warning',
    chromeLaunchConfig: {
      ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}),
      args: ['--no-sandbox'],
    },
  },
  urls: ['index', 'search', 'product-page', 'cart'].map(page => `${base}/${page}.html`),
};
