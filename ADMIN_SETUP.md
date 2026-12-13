# Admin Setup Guide

The site backend is **Firebase** (Authentication + Firestore) with
**Cloudinary** for project image/file uploads. There is no public
registration: the only account that should exist is the admin's.

## Firebase console checklist (one-time)

Project: `omar-ghanem-portfolio` — https://console.firebase.google.com

1. **Authentication** → Get started → enable **Email/Password**.
2. **Authentication → Users → Add user**: create the admin account with
   email `omac2461@gmail.com` and a strong password. This is the login
   for `/#/login`. (The email must match `ADMIN_EMAIL` in
   `src/integrations/firebase/client.ts`.)
3. **Firestore Database** → Create database → production mode.
4. **Firestore → Rules**: paste the rules below and Publish.

## Firestore security rules

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function isAdmin() {
      return request.auth != null
        && request.auth.token.email == 'omac2461@gmail.com';
    }

    // Portfolio projects: anyone can read, only admin can write
    match /projects/{projectId} {
      allow read: if true;
      allow write: if isAdmin();
    }

    // Contact form: anyone can submit a valid message,
    // only admin can read / mark read / delete
    match /contact_submissions/{submissionId} {
      allow create: if request.resource.data.keys().hasOnly(
            ['name', 'email', 'message', 'is_read', 'createdAt'])
        && request.resource.data.name is string
        && request.resource.data.name.size() > 0
        && request.resource.data.name.size() <= 100
        && request.resource.data.email is string
        && request.resource.data.email.size() <= 255
        && request.resource.data.message is string
        && request.resource.data.message.size() > 0
        && request.resource.data.message.size() <= 1000
        && request.resource.data.is_read == false;
      allow read, update, delete: if isAdmin();
    }
  }
}
```

## Cloudinary

- Cloud name: `un4vflm5`
- Unsigned upload preset: `my_projects` (folder: `portfolio`)
- Uploads happen from the admin dashboard only in practice, but the
  preset is unsigned, so keep its restrictions tight in the Cloudinary
  console (allowed formats: images + pdf/doc; max file size).

## Collections

- `projects`: title, description, image_url (comma-separated Cloudinary
  URLs), link, file_url, image_position, price_range, duration,
  industry, createdAt.
- `contact_submissions`: name, email, message, is_read, createdAt.
