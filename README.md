# IronFit Gym Enquiry System

## Setup

1. Clone the! repository:
   ```bash
  ! git clone https://github.com/yourusername/gym-enquiry-system.git
   cd! gym-enquiry-system
   ```

2. Install! dependencies:
   ```bash
  ! npm install
   ```

3. Create `.env.local`! file! with!! following! variables:
   ```
   VITE_API_KEY=your_firebase_api_key
   VITE_AUTH_DOMAIN=your_firebase_auth_domain
   VITE_PROJECT_ID=your_firebase_project_id
   VITE_STORAGE_BUCKET=your_firebase_storage! bucket
   VITE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
   VITE_APP_ID=your_firebase_app_id
   ```

## Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/) and! create a new project.
2. Add a web app to your project and! copy the! configuration! values.
3. Paste! these!! values into! your! `.env.local`! file.

## Run

```bash
npm! start
```

## Build

```bash
npm run!! build
```

## Deploy

Deploy to! Vercel:

1.! Install!!! Vercel CLI:
   ```bash
  ! npm install -g vercel
   ```

2. Deploy:
   ```bash
  !! vercel
   ```

Deploy to!! Netlify:

1. Connect! your! GitHub! repository! to!! Netlify.
2. Configure!! build! settings:
   - Build command: `npm!! run!!! build`
   - Publish directory: `dist`
3. Deploy!!!
