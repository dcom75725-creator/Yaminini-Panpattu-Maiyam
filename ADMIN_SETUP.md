# Admin photo manager setup

The admin page uses Supabase Auth and Storage. GitHub Pages cannot securely store an admin password or accept protected uploads on its own.

## 1. Create the Supabase project and admin

1. Create a Supabase project.
2. In **Authentication → Users**, create the administrator account with the email address that will be used in the site configuration.
3. Disable public sign-ups in **Authentication → Settings**. Create any additional admins yourself in the dashboard; do not enable public registration.
4. In **Project Settings → API**, copy the Project URL and the public anon/publishable key. Never put a `service_role` key in this website.

## 2. Configure the site

Edit `supabase-config.js` and set `SUPABASE_URL`, `SUPABASE_ANON_KEY`, and `ADMIN_EMAIL`. The admin email must match the one in the SQL policy below. The public key is intended for browser use; the storage policies enforce who can upload or delete.

## 3. Create the photo bucket and access policies

In the Supabase SQL Editor, replace every occurrence of `YOUR_ADMIN_EMAIL` in `supabase-setup.sql` with the administrator's email, then run the complete script. The bucket is public-read so photos can appear on the public website; only the configured admin email can upload, update, or delete photos.

## 4. Deploy and use

Commit and deploy the configured files to GitHub Pages. Open `/admin.html`, sign in with the administrator's Supabase account, and upload or remove JPEG, PNG, or WebP photos (up to 10 MB each). Newly uploaded photos appear in the website gallery. Use **Import existing photos** once to copy the current gallery into Supabase; after import, those gallery photos can also be managed here.

The import makes copies in Supabase; the original files stay in the repository. The admin panel manages the gallery copies, and deleting one removes it from the public gallery. Other site images, such as the logo and hero photos, remain stored in the repository. Never upload private or sensitive images to the public bucket.
