# NEXORA AI — Showcase Android source

## Design update
- Inspired by polished AI product showcase layouts: premium dark violet / purple / pink palette.
- Animated glowing AI orb, floating particles, feature cards, and a dedicated conversation panel.
- Arabic, English and French language switching.
- Original short synthesized welcome jingle, with a sound toggle and manual replay button.
- Responsive phone and tablet layout.

## Architecture decision
I recommend an **online-first hybrid assistant** to help many people: use a strong hosted AI model for high-quality answers, then add optional on-device features later for limited offline tasks. This gives better capability than relying only on a phone's local resources.

## Honest capability status
This package is an Android WebView source project and a front-end prototype. The current chat screen does not yet call an AI model. It intentionally explains that instead of pretending to be intelligent. The backend scaffold is in `backend/`; it must be configured with a real provider URL, model name, and secret API key stored only on the server. The app must then be configured with the deployed HTTPS backend address. Never place API keys in the APK or HTML.

## Build APK
Upload the contents of this folder to a GitHub repository on branch `main`. Open Actions and run `Build NEXORA AI APK`. Download artifact `NEXORA-AI-debug-APK` after a successful build.
