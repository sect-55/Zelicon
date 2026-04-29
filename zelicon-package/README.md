# zelicon

3D icons for React. Every brand logo, extruded in 3D. Free forever.

→ [zelicon.com](https://zelicon.com)

## Install

```bash
npm install zelicon three
```

## Use

```jsx
import { Icon3D } from 'zelicon'

export default function App() {
  return (
    <div>
      <Icon3D name="react"      size={80} />
      <Icon3D name="github"     size={80} />
      <Icon3D name="typescript" size={80} />
      <Icon3D name="docker"     size={80} />
    </div>
  )
}
```

## Available icons

| Social | Dev |
|--------|-----|
| x-twitter | javascript |
| instagram | typescript |
| youtube | python |
| github | rust |
| discord | go |
| tiktok | react |
| linkedin | docker |
| reddit | nodejs |
| whatsapp | graphql |
| spotify | linux |

## Next.js setup

Add to `next.config.ts`:
```js
// No extra config needed — Icon3D handles its own async loading
```

If you use App Router with `'use client'` — works out of the box.
If you use Pages Router — works out of the box.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | string | required | Icon name (see table above) |
| `size` | number | `80` | Width and height in pixels |
| `className` | string | — | CSS class |
| `style` | object | — | Inline styles |
| `onClick` | function | — | Click handler |
