# Form Error Lab

A local, dependency-free workshop-registration demo for testing a common UX flow: recovering from form errors without hunting for the broken field.

## Try it

Run `python3 -m http.server 8000 --bind 127.0.0.1` from this folder and open [localhost:8000](http://127.0.0.1:8000/). A local server is needed for browser modules. Use sample data only.

1. Submit the empty form. The error summary receives focus and lists all three problems.
2. Tab through the summary and press Enter on a link. It should focus its field. Inline messages are associated with invalid inputs.
3. Use River, river@example.com, and any listed workshop. Submit again. Stale error attributes and links are removed, and a success status appears.

## Tests

With Node.js 20 or later: `node --test validate.test.mjs`. The unit tests cover the pure validation module. For a browser smoke test, also perform the three steps above using only the keyboard, then repeat at 320 px width. Screen-reader behavior needs its own manual check.

The simple email check demonstrates feedback, not complete address validation. There is no backend, storage, or network submission. This is not a claim of WCAG compliance. See [W3C WAI's form notification tutorial](https://www.w3.org/WAI/tutorials/forms/notifications/).

Built with AI assistance. The sample input is synthetic.
