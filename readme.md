# WeCheck Email Templates

Standardized, branded email templates for WeCheck, built with [React Email](https://react-email.js.org/).

## Project Structure

```
emails/
├── account/          # Password, verification, recovery
├── communication/    # Invitations, contact forms
├── compliance/       # Compliance checks and reminders
├── components/       # Shared layout (WeCheckLayout.tsx)
├── marketing/        # Seasonal, promotional
├── onboarding/       # User and owner onboarding
├── reports/          # Compliance reports, digital footprint notifications
└── static/           # Logos and assets
```

- `emails/components/WeCheckLayout.tsx` is the master layout. It controls the header, border styling, and the global copyright footer across all templates.

## Installation

To integrate these templates directly into the main WeCheck application:

1. Drop the `wecheck-emails` directory into the main repository workspace.
2. The folder includes a configured `package.json` that exposes it as the `wecheck-emails` package.
3. Your workspace setup (Yarn, NPM, Turborepo) will automatically link it.

## Integration

### Dynamic Rendering

Import templates directly and render at runtime using `@react-email/render`:

```typescript
import { render } from '@react-email/render';
import { PasswordUpdated } from './emails/account/PasswordUpdated';

const html = await render(<PasswordUpdated username="John" updateTime="2026-03-06" />);
```

### Static HTML Export

Generate `.html` files for use with transactional email providers:

```sh
npm run export
```

Output will be written to the `out/` directory.

## Before Deploying

1. **Host static assets.** Upload the contents of `emails/static/` to a public CDN and update `baseUrl` in `WeCheckLayout.tsx`.
2. **Map props to your data.** Each template defines a TypeScript interface for its dynamic values (e.g., `username`, `teamName`). Wire these to your backend models.
3. **Set environment variables.** Ensure `VERCEL_URL` (or your equivalent) is configured so absolute URLs resolve correctly.

To create a new template, duplicate an existing `.tsx` file, rename it, and update the content. The dev server picks up new files automatically. You can spin up the visual dev server securely in this folder by running `npm run dev`.

Global changes to the header, footer, or border styles should be made in `WeCheckLayout.tsx`. All templates inherit from it.

## Getting Started

```sh
git clone https://github.com/pipxel/wecheck-email-templates.git
cd wecheck-emails
npm install
npm run dev
```
