# Testing Checklist - v2.1 Upgrade

This checklist should be followed to verify that all functionality works correctly after the upgrade.

## Pre-Testing Setup

### 1. Install Dependencies

```bash
# Frontend
cd app
rm -rf node_modules package-lock.json
npm install

# CDK
cd ../cdk
rm -rf node_modules package-lock.json
npm install
```

### 2. Environment Configuration

```bash
# Create/Update app/.env.local with:
VITE_USERPOOL_ID=your_pool_id
VITE_CLIENT_ID=your_client_id
```

## Frontend Application Testing

### Build & Development Server

- [ ] **Dev Server Starts**: `npm run dev` starts without errors
- [ ] **Production Build**: `npm run build` completes successfully
- [ ] **Build Output**: `build/` directory is created with assets
- [ ] **Preview Build**: `npm run preview` serves production build
- [ ] **No Console Errors**: Browser console shows no errors on load

### TypeScript Compilation

- [ ] **No Type Errors**: TypeScript compiles without errors
- [ ] **Type Checking**: `tsc --noEmit` passes without errors
- [ ] **Import Resolution**: All imports resolve correctly

### Routing (React Router v7)

- [ ] **Landing Page**: Navigate to `/` shows landing page
- [ ] **Sign In Route**: Navigate to `/signin` works
- [ ] **Sign Up Route**: Navigate to `/signup` works
- [ ] **Verify Route**: Navigate to `/verify` works
- [ ] **Request Code Route**: Navigate to `/requestcode` works
- [ ] **Forgot Password Route**: Navigate to `/forgotpassword` works
- [ ] **Change Password Route**: Navigate to `/changepassword` works (when authenticated)
- [ ] **Home Route**: Navigate to `/` shows home page (when authenticated)
- [ ] **Navigation Functions**: All `navigate()` calls work correctly
- [ ] **Back Navigation**: `navigate(-1)` goes back correctly

### Authentication Flows

#### Sign Up Flow
- [ ] Open sign up page
- [ ] Enter valid username, email, and password
- [ ] Click "Sign Up" button
- [ ] Success message displays
- [ ] Redirected to verification page
- [ ] Form validation works (invalid inputs show errors)

#### Verification Flow
- [ ] Open verification page (or redirected from sign up)
- [ ] Enter username and verification code
- [ ] Click "Send" button
- [ ] Success: redirected to sign in
- [ ] Error: error message displays
- [ ] "Resend Code" link works

#### Sign In Flow
- [ ] Open sign in page
- [ ] Enter valid username and password
- [ ] Click "Sign In" button
- [ ] Success: redirected to home page
- [ ] Error: appropriate error message displays
- [ ] "Forgot Password?" link works
- [ ] "Register a new account" link works
- [ ] Form validation works

#### Forgot Password Flow
- [ ] Click "Forgot Password?" link
- [ ] Enter username on request code page
- [ ] Click "Send Code" button
- [ ] Success message displays
- [ ] Click "Enter Code" button
- [ ] Enter username, code, and new password
- [ ] Click "Change Password" button
- [ ] Success: redirected to sign in

#### Change Password Flow (Authenticated)
- [ ] Sign in to account
- [ ] Navigate to change password
- [ ] Enter old and new password
- [ ] Click "Change Password" button
- [ ] Success message displays
- [ ] Error: appropriate error message displays

#### Sign Out Flow
- [ ] Click "Sign Out" button on home page
- [ ] Session ends
- [ ] Redirected to landing page
- [ ] Cannot access authenticated routes

### UI/UX Testing

#### Material-UI v6 Components
- [ ] **Buttons**: All buttons render and work correctly
- [ ] **Text Fields**: All input fields render and accept input
- [ ] **Typography**: All text displays correctly
- [ ] **Grid Layout**: Layout is responsive and correct
- [ ] **Paper**: Cards/papers display with correct styling
- [ ] **Icons**: GitHub icons display correctly
- [ ] **Theme**: Light theme applies correctly
- [ ] **Colors**: Primary/secondary/error colors display correctly

#### Responsive Design
- [ ] **Desktop View**: Layout works on large screens
- [ ] **Tablet View**: Layout works on medium screens (sm breakpoint)
- [ ] **Mobile View**: Layout works on small screens (xs breakpoint)
- [ ] **Logo Display**: Logo displays correctly at all sizes

#### Styling
- [ ] **Hover Effects**: Hover states work on links/buttons
- [ ] **Error States**: Error messages display in red
- [ ] **Success States**: Success messages display correctly
- [ ] **Form Validation**: Invalid fields show error styling
- [ ] **Spacing**: Margins and padding are consistent

### Testing

- [ ] **Run Tests**: `npm test` executes without errors
- [ ] **Test Coverage**: Tests pass with Vitest
- [ ] **No Test Errors**: All test assertions pass

### Performance

- [ ] **Fast Dev Server**: HMR updates in < 1 second
- [ ] **Build Time**: Production build completes in reasonable time
- [ ] **Bundle Size**: Check bundle size is optimized
- [ ] **Loading Speed**: App loads quickly in browser
- [ ] **No Memory Leaks**: No excessive memory usage

## CDK Infrastructure Testing

### Build & Compilation

- [ ] **TypeScript Compilation**: `npm run build` succeeds
- [ ] **No Type Errors**: TypeScript 5.7 compiles without errors
- [ ] **Watch Mode**: `npm run watch` works correctly

### CDK Operations

- [ ] **CDK Synth**: `npm run cdk synth` generates CloudFormation template
- [ ] **Template Valid**: Generated template has no errors
- [ ] **No Deprecation Warnings**: No warnings about deprecated constructs

### Testing

- [ ] **Run Tests**: `npm test` executes without errors
- [ ] **Jest 29**: Tests run with Jest 29.x
- [ ] **Test Coverage**: All tests pass

### Optional: Deployment Test

- [ ] **CDK Bootstrap**: `npm run cdk bootstrap` (if needed)
- [ ] **CDK Deploy**: `npm run cdk deploy` succeeds
- [ ] **Stack Created**: CloudFormation stack created successfully
- [ ] **Cognito Pool**: User pool and client created
- [ ] **Outputs**: Pool ID and Client ID displayed

## Integration Testing

### End-to-End Flow

- [ ] **Deploy CDK Stack**: Deploy infrastructure
- [ ] **Configure App**: Update .env.local with outputs
- [ ] **Complete Sign Up**: Register new user
- [ ] **Verify Account**: Verify with code from email
- [ ] **Sign In**: Sign in with new credentials
- [ ] **View Home**: Home page shows session info and attributes
- [ ] **Change Password**: Successfully change password
- [ ] **Sign Out & Sign In**: Sign out and sign back in with new password
- [ ] **Forgot Password**: Test forgot password flow

## Browser Compatibility

- [ ] **Chrome**: App works in Chrome
- [ ] **Firefox**: App works in Firefox
- [ ] **Safari**: App works in Safari
- [ ] **Edge**: App works in Edge

## Code Quality Checks

### Linting & Formatting

- [ ] **ESLint**: `npm run eslint` passes (or has acceptable warnings)
- [ ] **Prettier**: Code is properly formatted
- [ ] **No Console Errors**: Development console is clean
- [ ] **No Console Warnings**: No warnings in development

### Code Review

- [ ] **Import Paths**: All imports use correct paths (@mui/material, etc.)
- [ ] **Environment Variables**: Using import.meta.env.VITE_*
- [ ] **React Hooks**: All hooks used correctly
- [ ] **TypeScript Types**: Proper typing throughout
- [ ] **Error Handling**: Try-catch blocks in async operations
- [ ] **No Deprecated APIs**: No usage of deprecated functions

## Documentation Verification

- [ ] **README.md**: Updated with new instructions
- [ ] **MIGRATION_GUIDE.md**: Comprehensive migration notes
- [ ] **Comments**: Code comments are accurate
- [ ] **Environment Variables**: Documented correctly

## Known Issues & Workarounds

Document any issues found during testing:

### Issue Template:
```
**Issue**: [Description]
**Impact**: [High/Medium/Low]
**Workaround**: [Solution or temporary fix]
**Status**: [Open/Resolved]
```

## Sign-Off

- [ ] All critical tests passed
- [ ] All authentication flows verified
- [ ] Build process validated
- [ ] Documentation reviewed
- [ ] Ready for production use

**Tested By**: _________________

**Date**: _________________

**Notes**: 
_________________________________________________
_________________________________________________
_________________________________________________

## Post-Deployment Monitoring

After deployment to production:

- [ ] Monitor error logs for first 24 hours
- [ ] Check user authentication success rate
- [ ] Verify no regression in user experience
- [ ] Monitor application performance metrics
- [ ] Check for any browser-specific issues

## Rollback Plan

If critical issues are found:

1. **Immediate**: Revert to previous deployment
2. **Code**: Restore from backup or git checkout previous commit
3. **Environment**: Restore previous .env configuration
4. **Testing**: Re-test in staging environment
5. **Communication**: Notify stakeholders of rollback

## Success Criteria

✅ All authentication flows work correctly
✅ No critical bugs identified
✅ Performance meets or exceeds previous version
✅ All automated tests pass
✅ Documentation is complete and accurate
✅ Code quality standards met

## Additional Resources

- [Vite Documentation](https://vitejs.dev/)
- [React 19 Release Notes](https://react.dev/blog/2024/04/25/react-19)
- [React Router v7 Docs](https://reactrouter.com/)
- [MUI v6 Documentation](https://mui.com/)
- [AWS CDK v2 Reference](https://docs.aws.amazon.com/cdk/api/v2/)
