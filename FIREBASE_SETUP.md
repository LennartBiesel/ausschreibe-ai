# Firebase Integration

This project includes Firebase integration for authentication, database, and analytics.

## Setup

1. **Environment Variables**: Copy `.env.example` to `.env` and fill in your Firebase configuration:
   ```bash
   cp .env.example .env
   ```

2. **Firebase Configuration**: The Firebase config is located in `src/config/firebase.ts`

## Available Services

### Authentication
- Firebase Auth is configured and ready to use
- Example authentication component: `src/components/firebase-auth.tsx`
- Auth context provider: `src/context/auth-context.tsx`
- Auth utilities: `src/lib/firebase.ts`

### Firestore Database
- Firestore is configured for data storage
- Utility functions available in `src/lib/firebase.ts`

### Analytics
- Firebase Analytics is initialized automatically
- Available through `src/config/firebase.ts`

### Storage
- Firebase Storage is configured for file uploads
- Available through `src/config/firebase.ts`

## Usage Examples

### Using Authentication
```tsx
import { useAuth } from '@/context/auth-context';

function MyComponent() {
  const { user, loading } = useAuth();
  
  if (loading) return <div>Loading...</div>;
  if (!user) return <div>Please sign in</div>;
  
  return <div>Hello, {user.email}!</div>;
}
```

### Using Firestore
```tsx
import { addDocument, getDocuments } from '@/lib/firebase';

// Add a document
const addCompany = async (companyData) => {
  const id = await addDocument('companies', companyData);
  console.log('Company added with ID:', id);
};

// Get documents
const getCompanies = async () => {
  const companies = await getDocuments('companies');
  console.log('Companies:', companies);
};
```

## Integration with Existing App

Since you're currently using Clerk for authentication, you have two options:

1. **Replace Clerk with Firebase Auth**: 
   - Remove Clerk dependencies
   - Replace Clerk auth with Firebase auth context
   - Update your authentication routes

2. **Use Firebase for Database only**:
   - Keep Clerk for authentication
   - Use Firebase Firestore for data storage
   - Use Firebase Analytics for tracking

## Next Steps

1. Create a `.env` file with your Firebase configuration
2. Choose your authentication strategy (Clerk or Firebase)
3. Start using Firebase services in your components
4. Set up Firebase Security Rules for your Firestore database
5. Configure Firebase hosting if needed

## Security Notes

- Never commit your `.env` file to version control
- Configure Firebase Security Rules properly
- Use environment variables for all sensitive data
- Review Firebase Auth settings in the Firebase Console
