# Quick Start Guide - v2.1

Get up and running with the upgraded aws-cognito-react application in minutes.

## Prerequisites

- Node.js 18.x or 20.x LTS ([Download](https://nodejs.org/))
- npm 9.x or later (comes with Node.js)
- AWS Account (for Cognito)
- Git

## 1. Clone & Install

```bash
# Clone the repository
git clone <repository-url>
cd aws-cognito-react

# Install frontend dependencies
cd app
npm install

# Install CDK dependencies
cd ../cdk
npm install
```

## 2. Deploy AWS Infrastructure

```bash
cd cdk

# Build TypeScript
npm run build

# Bootstrap CDK (first time only)
npm run cdk bootstrap

# Deploy Cognito stack
npm run cdk deploy

# Note the outputs:
# - UserPoolId: us-east-1_XXXXXXXXX
# - UserPoolClientId: XXXXXXXXXXXXXXXXXX
```

## 3. Configure Environment

```bash
cd ../app

# Create environment file
cat > .env.local << EOF
VITE_USERPOOL_ID=<your-user-pool-id>
VITE_CLIENT_ID=<your-client-id>
EOF
```

**Important**: Use `VITE_` prefix, not `REACT_APP_`!

## 4. Start Development Server

```bash
# Still in app/ directory
npm run dev

# App will open at http://localhost:3000
```

## 5. Test the Application

### Create an Account
1. Click "SIGN IN" on landing page
2. Click "Register a new account"
3. Fill in username, email, and password
4. Submit the form
5. Check your email for verification code

### Verify Account
1. Enter username and verification code
2. Click "Send"
3. You'll be redirected to sign in

### Sign In
1. Enter username and password
2. Click "Sign In"
3. You'll see the home page with session info

## Common Commands

### Frontend (app/)
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm test         # Run tests
npm run eslint   # Lint code
npm run prettier # Format code
```

### CDK (cdk/)
```bash
npm run build       # Compile TypeScript
npm run watch       # Watch mode
npm test            # Run tests
npm run cdk synth   # Synthesize CloudFormation
npm run cdk deploy  # Deploy to AWS
npm run cdk destroy # Remove from AWS
```

## Troubleshooting

### Issue: `npm install` fails
**Solution**: Delete `node_modules` and `package-lock.json`, then run `npm install` again

### Issue: Port 3000 already in use
**Solution**: 
- Kill the process using port 3000, or
- Set a different port: `PORT=3001 npm run dev`

### Issue: Environment variables not working
**Solution**: 
- Verify you're using `VITE_` prefix (not `REACT_APP_`)
- Restart dev server after changing .env.local
- Check file is named `.env.local` (with the dot)

### Issue: CDK deploy fails
**Solution**:
- Verify AWS credentials are configured
- Run `aws sts get-caller-identity` to check AWS access
- Ensure you've run `npm run cdk bootstrap` first

### Issue: TypeScript errors
**Solution**:
- Run `npm run build` to see detailed errors
- Ensure TypeScript 5.7+ is installed
- Delete `node_modules` and reinstall

### Issue: Test verification code not received
**Solution**:
- Check spam folder
- Verify email in Cognito console
- Try "Resend Code" option

## What's Different from v2.0?

### Commands Changed
- `npm start` → `npm run dev`
- Environment variables: `REACT_APP_*` → `VITE_*`

### New Features
- ⚡ Faster dev server with Vite
- 🚀 React 19 with latest features
- 🎨 Material-UI v6 with better styling
- 📍 React Router v7 with improved APIs
- ✅ Vitest for faster testing

## Project Structure

```
aws-cognito-react/
├── app/                          # Frontend React application
│   ├── public/                   # Static assets
│   ├── src/
│   │   ├── components/          # Reusable components
│   │   ├── contexts/            # React contexts (auth)
│   │   ├── hooks/               # Custom hooks
│   │   ├── libs/                # Library integrations (Cognito)
│   │   └── routes/              # Page components
│   ├── index.html               # HTML entry point (Vite)
│   ├── vite.config.ts           # Vite configuration
│   ├── vitest.config.ts         # Test configuration
│   └── package.json             # Dependencies
│
├── cdk/                          # AWS CDK infrastructure
│   ├── bin/                     # CDK app entry
│   ├── lib/                     # CDK stacks
│   └── test/                    # CDK tests
│
├── README.md                     # Main documentation
├── MIGRATION_GUIDE.md           # v2.0 → v2.1 migration
├── TESTING_CHECKLIST.md         # Testing guide
├── UPGRADE_SUMMARY.md           # Upgrade details
└── QUICKSTART.md                # This file
```

## Key Files

- **app/src/App.tsx** - Main app component with routing
- **app/src/libs/cognito.ts** - AWS Cognito integration
- **app/src/contexts/authContext.tsx** - Authentication state management
- **app/.env.local** - Environment configuration (create this)
- **cdk/lib/cognito-stack.ts** - CDK infrastructure definition

## Useful Links

- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)
- [MUI Documentation](https://mui.com/)
- [React Router Documentation](https://reactrouter.com/)
- [AWS Cognito Documentation](https://docs.aws.amazon.com/cognito/)
- [AWS CDK Documentation](https://docs.aws.amazon.com/cdk/)

## Development Tips

### Hot Module Replacement (HMR)
Vite provides instant HMR - your changes appear immediately without full page reload!

### Debug Mode
Open browser DevTools (F12) to see:
- Network requests
- Console logs (user pool ID and client ID logged on startup)
- React components (with React DevTools extension)

### Code Formatting
Before committing:
```bash
npm run prettier  # Format code
npm run eslint    # Check for issues
```

### Testing During Development
```bash
npm test         # Run in watch mode
npm test -- run  # Run once
```

## Production Build

```bash
cd app

# Build for production
npm run build

# Output in build/ directory
ls -la build/

# Preview production build locally
npm run preview
```

## Deployment Options

### Static Hosting
Build output (`build/`) can be deployed to:
- AWS S3 + CloudFront
- Netlify
- Vercel
- GitHub Pages

### Example: Deploy to S3
```bash
aws s3 sync build/ s3://your-bucket-name/
aws cloudfront create-invalidation --distribution-id YOUR_DIST_ID --paths "/*"
```

## Getting Help

1. **Check Documentation**
   - README.md for general info
   - MIGRATION_GUIDE.md for upgrade details
   - TESTING_CHECKLIST.md for testing

2. **Review Code**
   - Check console for errors
   - Read TypeScript error messages
   - Review git commit history

3. **Common Issues**
   - Environment variables misconfigured
   - AWS credentials not set
   - Port conflicts
   - Cache issues (clear browser cache)

## Next Steps

Now that you're up and running:

1. ✅ Customize the UI theme (src/App.tsx)
2. ✅ Add additional routes/pages
3. ✅ Integrate with your backend API
4. ✅ Add more Cognito features (MFA, social login)
5. ✅ Configure CI/CD pipeline
6. ✅ Set up monitoring and logging

## Contributing

When making changes:
1. Create a feature branch
2. Make your changes
3. Run tests: `npm test`
4. Format code: `npm run prettier`
5. Commit with clear message
6. Create pull request

## License

MIT License - See LICENSE file for details

---

**Happy Coding! 🚀**

For detailed information, see:
- [README.md](./README.md) - Full documentation
- [MIGRATION_GUIDE.md](./MIGRATION_GUIDE.md) - Upgrade guide
- [TESTING_CHECKLIST.md](./TESTING_CHECKLIST.md) - Testing guide
