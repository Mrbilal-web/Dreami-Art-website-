"# Dreami-Art-website-" 
"# Dreami-Art-website-" 

## Tests

The page scripts are covered by Jest unit tests that run in a jsdom document.

```bash
npm install
npm test              # run the suite
npm run test:coverage # run the suite with a coverage report
```

Each test renders the markup a script expects (see `tests/helpers/fixtures.js`),
stubs the browser/third party APIs the script needs (`IntersectionObserver`,
`gsap`, canvas 2d context, `FileReader`) and then loads the script itself, so the
tests exercise the shipped files rather than copies of their logic.
