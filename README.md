# aws-cognito-react - v2

![signin](./logo.png)

If you are looking for v1 version it can be found on the legacy branch. With the release of v2, v1 is no longer supported

Reference implementation / boilerplate for AWS Cognito user management

## Demo

[aws-cognito-react-demo](http://aws-cognito-react.s3-website-us-west-2.amazonaws.com/)

## v2 Changes

- Switched to Typescript
- Replaced redux and saga's with react context
- Upgraded all libraries to latest major versions
- No security scan issues
- Hooks used to manage states
- Updated to Material UI 4x
- Added AWS CDK to manage infrastructure
- Cleaner and simpler Architecture
- Responsive design

## Latest Updates (v2.1)

### Frontend Application Upgrades:
- ✅ **Build Tool**: Migrated from Create React App to Vite for faster development and builds
- ✅ **React**: Upgraded to React 19.x with latest features
- ✅ **TypeScript**: Upgraded to TypeScript 5.7.x with improved type checking
- ✅ **React Router**: Upgraded to v7 (latest stable) with updated routing syntax
- ✅ **Material-UI**: Upgraded to MUI v6 with latest components and styling
- ✅ **Testing**: Migrated to Vitest for faster test execution
- ✅ **AWS SDKs**: Updated amazon-cognito-identity-js and aws-sdk to latest versions

### CDK Infrastructure Upgrades:
- ✅ **AWS CDK**: Upgraded to version 2.174.2 (latest stable)
- ✅ **TypeScript**: Upgraded to TypeScript 5.7.x
- ✅ **Testing**: Updated Jest and testing dependencies to latest versions

## AWS Cognito Infrastructure setup

To help deploy the AWS Cognito infrastructure I've create an Amazon Cloud Development (CDK) script

CDK set up instructions can be found [here](https://docs.aws.amazon.com/cdk/latest/guide/cli.html)

CDK deploy instructions

```bash
cd cdk
npm install
npm run cdk bootstrap   # only needed first time
npm run cdk deploy
```

After deployment copy the userPoolId and userPoolClientId values from the command line window; you will need these values in the app config step

## App Configuration

Setup the Cognito environment values by creating app/.env.local file and adding the following:

```bash
VITE_USERPOOL_ID=YOUR_USER_POOL_ID
VITE_CLIENT_ID=YOUR_CLIENT_ID
```

**Note**: Environment variables now use the `VITE_` prefix instead of `REACT_APP_` due to the migration to Vite.

## Development

The application now uses Vite for development and building:

```bash
cd app
npm install
npm run dev      # Start development server (replaces 'npm start')
npm run build    # Build for production
npm run preview  # Preview production build
npm test         # Run tests with Vitest
```

### Key Changes from Create React App to Vite:

1. **Development Server**: Use `npm run dev` instead of `npm start`
2. **Environment Variables**: Use `VITE_` prefix instead of `REACT_APP_`
3. **Build Output**: Output directory is `build/` (configured for compatibility)
4. **Faster Builds**: Vite provides significantly faster development and production builds
5. **Testing**: Uses Vitest instead of Jest for faster test execution

## Migration Notes

### React Router v7 Updates:
- Routes now use `<Routes>` and `<Route>` with `element` prop instead of `component` prop
- Navigation uses `useNavigate()` hook instead of `useHistory()`
- Route patterns follow v7 syntax

### MUI v6 Updates:
- Updated imports from `@material-ui/core` to `@mui/material`
- Theme creation uses `createTheme` instead of `createMuiTheme`
- Palette `type` changed to `mode` (e.g., `mode: 'light'`)
- `makeStyles` replaced with `styled` components and `sx` prop
- Grid props like `justify` renamed to `justifyContent`

## Other Solutions

[Firebase Auth](https://firebase.google.com/products/auth?gclid=Cj0KCQiAtqL-BRC0ARIsAF4K3WFgWD7NC4y4eJfdGZg68t4ovEoqpGrqWWk2kj1_htu5e2844DCBKVoaAhl_EALw_wcB) - Great for mobile and web. Fairly limited but easy to use. Integrates really nicely with other Firebase services

[Auth0](https://auth0.com/) - Comes with comprehensive and feature rich frontend. Seems to quicky get expensive but a very safe option

[Keycloak](https://www.keycloak.org/) - Excellent feature rich Enterprise service that offers fully themable frontend. No Cloud solution but easy to deploy to AWS using [this](https://github.com/dbroadhurst/aws-cdk-fargate-keycloak) CDK script

## Useful References

<https://www.npmjs.com/package/amazon-cognito-identity-js>

<https://docs.aws.amazon.com/cdk/api/latest/docs/aws-cognito-readme.html>

<https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-social-idp.html>

<https://docs.aws.amazon.com/cdk/latest/guide/getting_started.html>

<https://vitejs.dev/guide/> - Vite Documentation

