import { init, id } from '@instantdb/react';

// The ID is safe to be public. It's the same ID used in the Couple Things React Native app.
const APP_ID = 'b9575bd4-cf34-4d86-865c-2c9143ffba4b';

// We don't have a strict schema for the web form, we'll just push waitlist emails.
export const db = init({ appId: APP_ID });

export { id };
