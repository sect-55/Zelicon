# zelicon

3D icon library for React/Next.js — [zelicon.com](https://zelicon.com)

## Install (works RIGHT NOW — no npm account needed)

**Mac / Linux:**
```bash
node -e "$(curl -fsSL https://zelicon.com/api/install-script)"
```

**Windows (PowerShell):**
```powershell
curl -o install.js https://zelicon.com/api/install-script
node install.js
```

**Windows (CMD):**
```cmd
curl -o install.js https://zelicon.com/api/install-script && node install.js
```

## Use

```jsx
import Icon3D from './components/Icon3D'

<Icon3D name="react"  size={80} />
<Icon3D name="github" size={120} />
<Icon3D name="docker" size={64} />
```

## Available icons

x-twitter, instagram, youtube, github, discord, tiktok, linkedin,
reddit, whatsapp, spotify, javascript, typescript, python, rust,
go, react, docker, nodejs, graphql, linux

## Publish to npm (optional — to enable `npx zelicon install`)

```bash
cd cli
npm login          # login to your npm account
npm publish --access public
```

Once published, users can run: `npx zelicon@latest install`
