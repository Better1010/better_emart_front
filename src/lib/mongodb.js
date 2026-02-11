import { MongoClient } from 'mongodb';

const MONGODB_URI = process.env.MONGODB_URI;
const MONGODB_DB = 'Better';

if (!MONGODB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable inside .env.local');
}

let cached = global.mongo;

if (!cached) {
  cached = global.mongo = { conn: null, promise: null };
}

export async function connectToDatabase() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    };

    cached.promise = MongoClient.connect(MONGODB_URI, opts).then((client) => {
      return {
        client,
        db: client.db(MONGODB_DB),
      };
    });
  }
  cached.conn = await cached.promise;
  return cached.conn;
}

// Create user in users_clerk_auth collection
export async function createClerkUser(userData) {
  const { db } = await connectToDatabase();
  const users = db.collection('users_clerk_auth');
  
  try {
    const result = await users.insertOne(userData);
    console.log('User created in users_clerk_auth collection:', result.insertedId);
    return result;
  } catch (error) {
    console.error('Error creating user in MongoDB:', error);
    throw error;
  }
}

// Update user in users_clerk_auth collection
export async function updateClerkUser(clerkId, userData) {
  const { db } = await connectToDatabase();
  const users = db.collection('users_clerk_auth');
  
  try {
    const result = await users.updateOne(
      { clerkId },
      { $set: userData },
      { upsert: true }
    );
    console.log('User updated in users_clerk_auth collection:', result);
    return result;
  } catch (error) {
    console.error('Error updating user in MongoDB:', error);
    throw error;
  }
}

// Delete user from users_clerk_auth collection
export async function deleteClerkUser(clerkId) {
  const { db } = await connectToDatabase();
  const users = db.collection('users_clerk_auth');
  
  try {
    const result = await users.deleteOne({ clerkId });
    console.log('User deleted from users_clerk_auth collection:', result);
    return result;
  } catch (error) {
    console.error('Error deleting user from MongoDB:', error);
    throw error;
  }
}

// Get user from users_clerk_auth collection
export async function getClerkUser(clerkId) {
  const { db } = await connectToDatabase();
  const users = db.collection('users_clerk_auth');
  
  try {
    const user = await users.findOne({ clerkId });
    return user;
  } catch (error) {
    console.error('Error getting user from MongoDB:', error);
    throw error;
  }
}
