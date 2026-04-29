# Publishing zelicon to npm

This folder is the zelicon npm package. One-time setup:

## Step 1 — Create npm account
Go to https://www.npmjs.com/signup

## Step 2 — Login
```bash
npm login
```

## Step 3 — Publish
```bash
cd zelicon-package
npm publish --access public
```

That's it. Users can now run:
```bash
npm install zelicon three
```

And use in any React project:
```jsx
import { Icon3D } from 'zelicon'
<Icon3D name="react" size={80} />
```

## Updating
Bump version in package.json, then:
```bash
npm publish
```
