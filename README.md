# Code Vault

A personal code snippet library built with React, Vite, Firebase Authentication, and Cloud Firestore and Firebase.

## Local setup

1. Create a Firebase project and register a **Web app** in the Firebase console.
2. In **Authentication → Sign-in method**, enable **Email/Password** and **Google**.
3. Create a Cloud Firestore database.
4. Copy `.env.example` to `.env.local` and fill in the Firebase Web App values. These `VITE_` values are included in the browser bundle; never put service-account keys or other private credentials in this file.
5. Install dependencies and start the app:

   ```sh
   npm ci
   npm run dev
   ```

6. Publish the Firestore rules:

   ```sh
   npx firebase-tools login
   npx firebase-tools deploy --only firestore:rules --project YOUR_FIREBASE_PROJECT_ID
   ```

The rules allow only verified `@ac.bd` accounts to read and write their own documents in the top-level `notes` collection. Each note stores `title`, `content`, `userId`, and `createdAt`; the app queries notes by the signed-in user's UID. Email-domain validation in the UI is only a usability check; the Firestore rules enforce access and ownership.

If you already saved data in the earlier `users/{uid}/snippets` layout, those documents are not automatically moved into `notes`; migrate them before switching production traffic.

Email/password registration sends an email verification link. Users must verify before entering the workspace. Google sign-in also checks for a verified `@ac.bd` address. Add `localhost` and your deployed hostname under **Authentication → Settings → Authorized domains**. The app supports password reset and keeps a local Firestore cache for offline use. On shared computers, sign out and avoid relying on offline cached data because the browser cache is stored on that device.

Snippet titles and code are stored in Cloud Firestore; Firebase Storage is not needed for this text-based content. Offline persistence uses the browser's local Firestore cache.

## Deploy with Firebase Hosting

The Firebase Hosting configuration serves the Vite `dist/` output and rewrites app routes to `index.html`. From the project root, after `.env.local` is configured:

```sh
npx firebase-tools login
npm run build
npx firebase-tools deploy --only hosting,firestore:rules --project YOUR_FIREBASE_PROJECT_ID
```

Add the Hosting domain shown by Firebase to **Authentication → Settings → Authorized domains**. To deploy only the frontend later, use `--only hosting`; to publish only security rules, use `--only firestore:rules`.

## Deploy with Azure Static Web Apps

Create a **Free** Static Web App connected to the GitHub repository. Use the React build preset with app location `/`, an empty API location, and output location `dist`. The `public/staticwebapp.config.json` file is copied into `dist` and rewrites app routes such as `/login` to `index.html`, so refreshing a route does not return 404.

The GitHub Actions workflow must use `output_location: "dist"` and pass the four `VITE_FIREBASE_*` repository secrets as environment variables to the **Build And Deploy** step. Vite embeds them during the build; Azure runtime application settings alone do not configure this static frontend.

## Deploy to an AWS EC2 instance

This is a static Vite app: build it on the EC2 instance and let Nginx serve `dist/`. Firebase remains the authentication and database service; do not run a Firebase Admin service account in the browser.

### 1. Create and secure the instance

1. Launch an Ubuntu Server LTS EC2 instance.
2. Assign an Elastic IP if you plan to point a domain at it.
3. Configure its security group:
   - SSH (`22`) from **your IP only**.
   - HTTP (`80`) and HTTPS (`443`) from the internet.
   - Do not expose Vite's development port (`5173`).
4. Connect with your EC2 SSH key.

### 2. Install Node.js and Nginx

Install Node.js 22 LTS, then install Nginx and the deployment tools:

```sh
sudo apt update
sudo apt install -y ca-certificates curl gnupg
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs nginx git rsync
node --version
npm --version
```

Use Node.js 22 for the Vite build.

### 3. Build and publish the app

Clone the repository on EC2, create `.env.local` with the Firebase Web App values from `.env.example`, then run:

```sh
npm ci
npm run build
sudo mkdir -p /var/www/code-vault
sudo rsync -a --delete dist/ /var/www/code-vault/
sudo chown -R www-data:www-data /var/www/code-vault
sudo cp deploy/nginx.conf /etc/nginx/sites-available/code-vault
sudo ln -sfn /etc/nginx/sites-available/code-vault /etc/nginx/sites-enabled/code-vault
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t
sudo systemctl reload nginx
```

The Nginx configuration includes a fallback to `index.html` so React Router routes such as `/notes` continue to work after refresh.

### 4. Add a domain and HTTPS

1. Point a DNS `A` record at the instance's Elastic IP.
2. Add the domain to **Firebase Authentication → Settings → Authorized domains**.
3. Install Certbot and issue a certificate for the domain:

   ```sh
   sudo apt install -y certbot python3-certbot-nginx
   sudo certbot --nginx -d your-domain.example
   ```

4. Open the HTTPS site and test registration, verification, sign-in, snippet CRUD, and password reset.

Rebuild and repeat the `rsync`/Nginx reload steps after each frontend update. Keep `.env.local`, SSH private keys, and any Firebase service-account credentials out of Git. Firebase Web App configuration is visible in the client bundle, so Firestore security rules—not hidden frontend values—must protect user data.

## Reference acceptance checklist

- Register using an `@ac.bd` email and verify it; reject a non-institutional email.
- Sign in with email/password or Google using an eligible verified account.
- Confirm auth state is restored after refresh and `/dashboard` redirects when signed out.
- Create, list, edit, and delete notes; confirm each Firestore document has the signed-in user's `userId`.
- Sign out, then deploy and test the public Hosting or EC2 URL.
