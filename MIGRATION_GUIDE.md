# Migration Guide - v2.0 to v2.1

This guide covers the major upgrades and changes made in v2.1 of aws-cognito-react.

## Overview of Changes

### Frontend Application (app/)
- **Build Tool**: Migrated from Create React App to Vite
- **React**: Upgraded from 18.2.0 to 19.0.0
- **TypeScript**: Upgraded from 4.7.4 to 5.7.2
- **React Router**: Upgraded from v5.3.0 to v7.1.1
- **Material-UI**: Upgraded from v5.10.x to v6.1.9
- **Testing**: Migrated from Jest (react-scripts) to Vitest
- **AWS SDKs**: Updated to latest versions

### CDK Infrastructure (cdk/)
- **AWS CDK**: Upgraded from 2.30.0 to 2.174.2
- **TypeScript**: Upgraded from 3.9.7 to 5.7.2
- **Jest**: Upgraded from 26.x to 29.x

## Breaking Changes

### 1. Environment Variables

**Old (CRA):**
```bash
REACT_APP_USERPOOL_ID=your_pool_id
REACT_APP_CLIENT_ID=your_client_id
```

**New (Vite):**
```bash
VITE_USERPOOL_ID=your_pool_id
VITE_CLIENT_ID=your_client_id
```

**In Code:**
```typescript
// Old
const poolId = process.env.REACT_APP_USERPOOL_ID

// New
const poolId = import.meta.env.VITE_USERPOOL_ID
```

### 2. Development Scripts

**Old:**
```bash
npm start       # Start development server
npm run build   # Build for production
npm test        # Run tests
```

**New:**
```bash
npm run dev     # Start development server (Vite)
npm run build   # Build for production (TypeScript + Vite)
npm run preview # Preview production build
npm test        # Run tests (Vitest)
```

### 3. React Router Changes

**Old (v5):**
```tsx
import { Switch, Route, useHistory } from 'react-router-dom'

// Routes
<Switch>
  <Route path="/signin" component={SignIn} />
  <Route path="/" component={Landing} />
</Switch>

// Navigation
const history = useHistory()
history.push('/home')
history.goBack()
```

**New (v7):**
```tsx
import { Routes, Route, useNavigate } from 'react-router-dom'

// Routes
<Routes>
  <Route path="/signin" element={<SignIn />} />
  <Route path="/" element={<Landing />} />
</Routes>

// Navigation
const navigate = useNavigate()
navigate('/home')
navigate(-1)  // go back
```

### 4. Material-UI (MUI) Changes

**Old (v4/v5):**
```tsx
import { makeStyles } from '@material-ui/core/styles'
import { createMuiTheme } from '@material-ui/core/styles'
import Button from '@material-ui/core/Button'

const useStyles = makeStyles({
  root: {
    height: '100vh',
  },
})

const theme = createMuiTheme({
  palette: {
    type: 'light',
  },
})

// In component
const classes = useStyles()
<Grid className={classes.root} justify="center">
```

**New (v6):**
```tsx
import { styled } from '@mui/material/styles'
import { createTheme } from '@mui/material/styles'
import Button from '@mui/material/Button'

const StyledGrid = styled(Grid)({
  height: '100vh',
})

// Or use sx prop
<Grid sx={{ height: '100vh' }} justifyContent="center">

const theme = createTheme({
  palette: {
    mode: 'light',
  },
})
```

**Key MUI v6 Changes:**
- Import path: `@material-ui/core` → `@mui/material`
- Import path: `@material-ui/icons` → `@mui/icons-material`
- Theme creation: `createMuiTheme` → `createTheme`
- Palette mode: `type: 'light'` → `mode: 'light'`
- Grid props: `justify` → `justifyContent`
- Styling: `makeStyles` → `styled` components or `sx` prop

### 5. React 19 Changes

**Old:**
```tsx
import ReactDOM from 'react-dom'

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
)
```

**New:**
```tsx
import { createRoot } from 'react-dom/client'

const root = createRoot(document.getElementById('root')!)
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
```

### 6. Testing Changes

**Old (Jest with CRA):**
```tsx
import { render, screen } from '@testing-library/react'

test('renders component', () => {
  render(<App />)
  expect(screen.getByText(/text/i)).toBeInTheDocument()
})
```

**New (Vitest):**
```tsx
import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'

describe('App', () => {
  it('renders component', () => {
    const { container } = render(<App />)
    expect(container).toBeTruthy()
  })
})
```

## File Structure Changes

### New Files Added:
- `app/vite.config.ts` - Vite configuration
- `app/vitest.config.ts` - Vitest test configuration
- `app/tsconfig.node.json` - TypeScript config for Vite
- `app/index.html` - Moved from `app/public/index.html`
- `app/src/vite-env.d.ts` - Vite environment types
- `app/eslint.config.js` - ESLint flat config (v9)

### Files Removed:
- `app/src/react-app-env.d.ts` - Replaced by `vite-env.d.ts`

### Files Modified:
- `app/public/index.html` - No longer used (moved to root)
- `app/package.json` - Updated dependencies and scripts
- `app/tsconfig.json` - Updated for TypeScript 5.7 and Vite

## TypeScript 5.7 Changes

### New Compiler Options:
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "skipLibCheck": true
  }
}
```

### Benefits:
- Improved type inference
- Better performance
- New TypeScript features (decorators, const type parameters, etc.)

## Installation & Setup

### Fresh Install:

```bash
# Frontend
cd app
rm -rf node_modules package-lock.json
npm install
npm run dev

# CDK
cd ../cdk
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Environment Setup:

1. Copy your existing `.env.local` file
2. Update variable names from `REACT_APP_*` to `VITE_*`
3. Update the file with your Cognito settings

## Verification Steps

### 1. Frontend Build:
```bash
cd app
npm run dev      # Should start on http://localhost:3000
npm run build    # Should build successfully to build/
npm test         # Tests should pass
```

### 2. CDK Build:
```bash
cd cdk
npm run build    # Should compile TypeScript successfully
npm test         # Tests should pass
npm run cdk synth # Should synthesize CloudFormation template
```

## Common Issues & Solutions

### Issue: Import errors with MUI
**Solution**: Update all imports from `@material-ui/*` to `@mui/*`

### Issue: Grid prop warnings
**Solution**: Update `justify` to `justifyContent`, `alignItems` stays the same

### Issue: Environment variables not found
**Solution**: Update from `process.env.REACT_APP_*` to `import.meta.env.VITE_*`

### Issue: useHistory not found
**Solution**: Import and use `useNavigate` instead of `useHistory`

### Issue: TypeScript errors with styled components
**Solution**: Ensure `@mui/material` and `@emotion/react` are on compatible versions

## Performance Improvements

### Vite Benefits:
- **Dev Server**: Near-instant HMR (Hot Module Replacement)
- **Build Time**: 3-5x faster production builds
- **Bundle Size**: Optimized tree-shaking and code splitting

### React 19 Benefits:
- Improved concurrent rendering
- Better memory management
- Enhanced developer experience

### MUI v6 Benefits:
- Better TypeScript support
- Improved performance
- Smaller bundle size

## Rollback Plan

If you need to rollback to the previous version:

```bash
# Checkout the previous commit before the upgrade
git log --oneline
git checkout <previous-commit-hash>

# Or restore from backup
# Restore your backed up app/ and cdk/ directories
```

## Support

For issues or questions:
1. Check the [Vite Migration Guide](https://vitejs.dev/guide/migration.html)
2. Review [React Router v7 Migration](https://reactrouter.com/en/main/upgrading/v6)
3. Consult [MUI v6 Migration Guide](https://mui.com/material-ui/migration/migration-v5/)
4. Review [React 19 Upgrade Guide](https://react.dev/blog/2024/04/25/react-19-upgrade-guide)

## Summary

This upgrade brings the project to use the latest stable versions of all major dependencies, providing:
- ✅ Better developer experience
- ✅ Faster build times
- ✅ Improved type safety
- ✅ Modern tooling
- ✅ Long-term maintainability
- ✅ Security updates

All authentication flows, routing, and functionality remain intact with updated syntax and patterns.
