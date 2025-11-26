# 🚀 How to Use LinguaPod on Your Phone

To use LinguaPod on your phone **without your laptop**, you need to deploy it to the internet. The best and free way is using **Vercel**.

## Option 1: Deploy to Vercel (Recommended)
This gives you a real website URL (e.g., `linguapod.vercel.app`) that works anywhere.

### Prerequisites
1.  A **GitHub** account.
2.  A **Vercel** account (login with GitHub).

### Steps
1.  **Push your code to GitHub**:
    *   Create a new repository on GitHub.
    *   Run these commands in your terminal:
        ```bash
        git init
        git add .
        git commit -m "Initial commit"
        git branch -M main
        git remote add origin <YOUR_GITHUB_REPO_URL>
        git push -u origin main
        ```
2.  **Deploy on Vercel**:
    *   Go to [Vercel Dashboard](https://vercel.com/dashboard).
    *   Click **"Add New..."** -> **"Project"**.
    *   Import your `lingua-pod` repository.
    *   **IMPORTANT**: In the "Environment Variables" section, add:
        *   Name: `VITE_GROQ_API_KEY`
        *   Value: `your_groq_api_key_here` (copy it from your `.env` file)
    *   Click **"Deploy"**.

3.  **Install on Phone**:
    *   Open the provided URL in Chrome (Android) or Safari (iOS).
    *   **Android**: Tap `⋮` (Menu) -> "Add to Home Screen".
    *   **iOS**: Tap Share icon -> "Add to Home Screen".
    *   It will look and feel like a real app!

---

## Option 2: Local Network (Requires Laptop ON)
If you just want to test it at home while your laptop is running.

1.  Find your laptop's IP address:
    *   Open terminal and run `ipconfig`.
    *   Look for `IPv4 Address` (e.g., `192.168.1.15`).
2.  Update `vite.config.js`:
    *   Ensure `server: { host: true }` is set (I have already done this for you).
3.  Run the app:
    *   `npm run dev`
4.  Open on Phone:
    *   Type `http://YOUR_LAPTOP_IP:5173` (e.g., `http://192.168.1.15:5173`) in your phone's browser.

---

## Option 3: Run Natively on Android (Advanced)
You can run the code directly on Android using **Termux**, but it's complicated to set up. **Option 1 is much better.**
