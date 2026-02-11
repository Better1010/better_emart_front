# Clerk + MongoDB Integration Setup

## Environment Variables

Create a `.env.local` file in your project root with the following variables:

```env
# Clerk Configuration
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key_here
CLERK_SECRET_KEY=your_clerk_secret_key_here

# MongoDB Configuration
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/Better?retryWrites=true&w=majority

# Webhook Configuration
CLERK_WEBHOOK_SECRET=your_webhook_secret_here
```

## MongoDB Connection String Format

```
mongodb+srv://<username>:<password>@<cluster-url>/<database-name>?retryWrites=true&w=majority
```

Example:
```
MONGODB_URI=mongodb+srv://myuser:mypassword@cluster0.abc123.mongodb.net/Better?retryWrites=true&w=majority
```

## Database Structure

**Database:** `Better`  
**Collection:** `users_clerk_auth`

```javascript
{
  _id: ObjectId,
  clerkId: "user_2abc123...", // Clerk user ID
  email: "user@example.com",
  firstName: "John",
  lastName: "Doe",
  createdAt: ISODate,
  updatedAt: ISODate
}
```

## Clerk Webhook Setup

### Step 1: Go to Clerk Dashboard
1. Log in to your [Clerk Dashboard](https://dashboard.clerk.com)
2. Select your application

### Step 2: Create Webhook
1. Go to **Webhooks** in the left sidebar
2. Click **"Add Endpoint"**
3. Set the endpoint URL to: `https://yourdomain.com/api/webhooks/clerk`
4. Select the following events:
   - `user.created`
   - `user.updated` 
   - `user.deleted`

### Step 3: Get Webhook Secret
1. After creating the webhook, click on it
2. Copy the **Signing Secret**
3. Add it to your `.env.local` as `CLERK_WEBHOOK_SECRET`

## How It Works

1. **User Signs Up** → Clerk creates account → Webhook fires → User record created in `users_clerk_auth` collection
2. **User Updates Profile** → Clerk updates account → Webhook fires → User record updated in MongoDB
3. **User Deletes Account** → Clerk deletes account → Webhook fires → User record deleted from MongoDB

## Testing

1. Sign up a new user through your app
2. Check your MongoDB `users_clerk_auth` collection
3. Verify the user data is stored correctly
4. Update user profile and check if MongoDB record is updated
5. Delete user and verify record is removed from MongoDB

## Files Created

- `src/lib/mongodb.js` - MongoDB connection and CRUD operations
- `src/app/api/webhooks/clerk/route.js` - Clerk webhook handler
