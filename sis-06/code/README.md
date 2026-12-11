# Pantry Portion Checker (code version)

Browser-native HTML and JavaScript. No build step and no third-party packages.

```sh
cd sis-06/code
python3 -m http.server 8000 --bind 127.0.0.1
# open http://localhost:8000 in a browser
```

Validation is in `validate.js`, calculation in `logic.js`, and DOM output/event handling in `output.js`. Stop the server with Ctrl-C. Run the eight code contract cases with `node --test ../tests/contract.test.mjs`.
