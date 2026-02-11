import { headers } from 'next/headers';
import { Webhook } from 'svix';
import { createClerkUser, updateClerkUser, deleteClerkUser } from '../../../../lib/mongodb';

export async function POST(req) {
  // Get the headers
  const headerPayload = await headers();
  const svix_id = headerPayload.get('svix-id');
  const svix_timestamp = headerPayload.get('svix-timestamp');
  const svix_signature = headerPayload.get('svix-signature');

  // If there are no headers, error out
  if (!svix_id || !svix_timestamp || !svix_signature) {
    return new Response('Error occured -- no svix headers', {
      status: 400,
    });
  }

  // Get the body
  const payload = await req.json();
  const body = JSON.stringify(payload);

  // Create a new Svix instance with your secret.
  const wh = new Webhook(process.env.CLERK_WEBHOOK_SECRET || '');

  let evt;

  // Verify the payload with the headers
  try {
    evt = wh.verify(body, {
      'svix-id': svix_id,
      'svix-timestamp': svix_timestamp,
      'svix-signature': svix_signature,
    });
  } catch (err) {
    console.error('Error verifying webhook:', err);
    return new Response('Error occured', {
      status: 400,
    });
  }

  // Get the ID and type
  const { id } = evt.data;
  const eventType = evt.type;

  console.log(`Webhook with an ID of ${id} and type of ${eventType}`);
  console.log('Webhook body:', body);

  // Handle the webhook
  if (eventType === 'user.created') {
    const { id, email_addresses, first_name, last_name, created_at, updated_at } = evt.data;

    try {
      const userData = {
        clerkId: id,
        email: email_addresses[0]?.email_address || '',
        firstName: first_name || '',
        lastName: last_name || '',
        createdAt: new Date(created_at),
        updatedAt: new Date(updated_at),
        trackrecord: [], // Initialize empty trackrecord array
      };

      await createClerkUser(userData);
      console.log('User created successfully in users_clerk_auth collection');
    } catch (error) {
      console.error('Error creating user in MongoDB:', error);
      return new Response('Error creating user', { status: 500 });
    }
  }

  if (eventType === 'user.updated') {
    const { id, email_addresses, first_name, last_name, updated_at } = evt.data;

    try {
      const userData = {
        email: email_addresses[0]?.email_address || '',
        firstName: first_name || '',
        lastName: last_name || '',
        updatedAt: new Date(updated_at),
      };

      await updateClerkUser(id, userData);
      console.log('User updated successfully in users_clerk_auth collection');
    } catch (error) {
      console.error('Error updating user in MongoDB:', error);
      return new Response('Error updating user', { status: 500 });
    }
  }

  if (eventType === 'user.deleted') {
    try {
      await deleteClerkUser(id);
      console.log('User deleted successfully from users_clerk_auth collection');
    } catch (error) {
      console.error('Error deleting user from MongoDB:', error);
      return new Response('Error deleting user', { status: 500 });
    }
  }

  return new Response('', { status: 200 });
}
