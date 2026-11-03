# Private deployment and device acceptance

## Before any real assets

1. Build and deploy placeholder-only content to Cloudflare Pages. Keep repository access private. Build output and deployment history containing personal assets must never be publicly shared.
2. Configure Cloudflare Access for the complete production hostname with no path restriction. Allow only the two authorized identities using an identity provider or email one-time PIN. Do not use Everyone or Bypass policies. Choose a session duration with the users and test expiry.
3. Protect the production `project.pages.dev` hostname, all preview/branch/deployment aliases (`*.project.pages.dev`), and every custom hostname. The dashboard preview Access switch alone does not protect production or a custom hostname. Follow Cloudflare's current Pages known-issues instructions to include production. Remove obsolete unprotected deployments before uploading real media.
4. Verify in a clean browser without cookies that `/`, a direct JS URL, font URL, `/manifest.webmanifest`, `/sw.js`, and direct photo/audio URLs all require authentication. Repeat against every hostname and deployment alias. An unauthorized identity must be denied. After signing in, all assets should load from the same protected origin.
5. Only after all paths and aliases pass, add real assets and redeploy. Repeat direct-asset tests. Never use public image/CDN URLs, public repositories, analytics, or a client-side password gate.

No Cloudflare account or authorized identities were supplied to this implementation session. Access is therefore **not configured or verified** by the local source. Headers and robots directives discourage indexing but do not authenticate anyone.

## Privacy and offline behavior

`_headers` marks all resources private/no-store. The service worker caches no personal content and forwards navigations to the network. When offline after activation it displays only a generic reconnect page. An already open countdown continues locally. Offline reopening intentionally cannot display the story or personal images because an offline cache cannot enforce remote session revocation. Check actual response headers after deployment; Cloudflare Access redirects and edge policy may affect them.

Authorized viewers can still see content already open on their device. Access revocation is not remote erasure. Test session expiration by closing and reopening the app, not only by leaving a loaded page open.

## Test on both iPhones (record iOS version, result, date)

- Safari: authorized sign-in, rejected identity, direct asset authorization, logout, session expiry and reauthentication.
- Home Screen: authenticate in Safari, Share → Add to Home Screen → Open as Web App where offered; verify standalone launch, approved icon, login transfer or reauthentication, app close/reopen, device restart, and expiry.
- Test expired session with page and direct media URLs, in Safari and standalone. Authentication should return to the intended page, without a redirect loop. Do not weaken Access if installation or login fails; use Safari until resolved.
- Online/offline: while open, enable airplane mode and confirm countdown advances. Close and relaunch offline; expect neutral reconnect content or the platform network error before service worker activation, never an offline saved private story. Reconnect, retry, and authenticate again if required.
- At 320, 375, 390, and 430 CSS pixels: equal photo prominence, no horizontal overflow, readable scripture, portrait/landscape, reduced motion and larger text.
- First and returning visits: no blocked scrolling, immediate countdown link, no automatic music. Test play/pause, silent switch behavior, background/resume, missing/unreachable song, and VoiceOver.
- Boundary: locally set `target` to a few seconds ahead, confirm arrival copy replaces countdown only; restore `2030-02-03T00:00:00+05:30` before build. Run tests to verify exact IST/UTC equivalence.

## References checked for this revision

- [Cloudflare Pages preview protection](https://developers.cloudflare.com/pages/configuration/preview-deployments/)
- [Cloudflare Pages known issues, production Access coverage](https://developers.cloudflare.com/pages/platform/known-issues/)
- [Cloudflare Access web applications](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/)
- [WebKit Safari 17.2, Home Screen login cookie copying](https://webkit.org/blog/14787/webkit-features-in-safari-17-2/)

WebKit documents copying login cookies on installation; that is a basis for device testing, not proof of this Access setup's compatibility.
