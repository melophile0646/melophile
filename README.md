# X Follow-to-Unlock (Vercel)

A lightweight, mobile-friendly landing page for `@melophile0646`.

## Change the destination link
Open `config.js` and replace:

```js
window.UNLOCK_DESTINATION = "https://example.com";
```

with any URL you want. You can change it later without editing the page design.

## Deploy to Vercel
1. Create a GitHub repository and upload all four project files (`index.html`, `style.css`, `config.js`, `script.js`).
2. Sign in at https://vercel.com/ and choose **Add New → Project**.
3. Import the repository.
4. Keep the default settings and click **Deploy**.

## Important limitation
This starter uses an **honour-system gate**: the visitor opens your X profile, then returns and clicks “I followed — unlock link”. A normal static website cannot independently confirm that the visitor followed you. This page does not claim to verify follows. Real follow verification requires an X developer app, OAuth sign-in, appropriate API access/scopes, and a server-side verification endpoint.
