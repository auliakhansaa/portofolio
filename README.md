# Aulia Khansa Damarani — Portfolio

Clean, content-rich portfolio for **Project Manager & Product Manager (IT Consulting)**. Ready to deploy to **GitHub Pages** (username.github.io).

## Deploy to GitHub Pages

### Option A: User/Organization site (e.g. `yourusername.github.io`)

1. Create a new repository on GitHub named **exactly**: `yourusername.github.io` (replace with your GitHub username).
2. Clone it locally, then copy all files from this folder into the repo (including `index.html`, `css/`, `js/`).
3. Push to GitHub:
   ```bash
   git add .
   git commit -m "Add portfolio"
   git push -u origin main
   ```
4. Go to **Settings → Pages**. Under "Source" choose **Deploy from a branch**.
5. Branch: **main**, folder: **/ (root)**. Save.
6. After a minute or two, your site will be live at **https://yourusername.github.io**.

### Option B: Project site (e.g. `yourusername.github.io/portfolio`)

1. Create any repository name (e.g. `portfolio`).
2. Upload or push this project into that repo.
3. Go to **Settings → Pages**. Source: **Deploy from a branch**.
4. Branch: **main**, folder: **/ (root)** or **/docs** (if you put the site in a `docs` folder). Save.
5. Site will be at **https://yourusername.github.io/portfolio** (replace `portfolio` with your repo name).

## Edit content

- **index.html** — Update hero, about, projects, and contact links (LinkedIn, email, resume).
- **Projects** — All projects now include Challenges, Solutions, and Results sections. Review and customize as needed.
- **Documentation** — Add your screenshots to showcase PM artifacts (Gantt charts, UAT matrices, task boards, etc.).

### Add your photos

**Profile Photo:**
1. Place your professional photo in the `images/` folder.
2. Name it `photo.jpg` (or update the filename in `index.html`).
3. Recommended size: **400x400px** or larger (square format works best).

**Project Images:**
1. Add project screenshots/demos to `images/projects/` folder.
2. Name them according to the project (e.g., `accounting-financial.jpg`, `document-generator.jpg`, etc.).
3. Recommended size: **560x360px** or similar aspect ratio.
4. Supported formats: `.jpg`, `.jpeg`, `.png`, `.webp`

**Documentation Screenshots:**
1. Add your PM artifacts to `images/documentation/` folder.
2. Examples: Gantt charts, task boards, UAT matrices, status reports, risk registers.
3. Name them descriptively (e.g., `gantt-chart-1.jpg`, `uat-matrix-1.jpg`, etc.).
4. Recommended size: **800x600px** or larger for readability.

If images are missing, the portfolio will still work—placeholders will show until you add them.

## Local preview

### Method 1: Simple (just open the file)
Double-click `index.html` or right-click → "Open with" → your browser.  
**Note:** Some features (like smooth scrolling) work better with a local server.

### Method 2: Local server (recommended)

**Using Python (if installed):**
```powershell
# Navigate to the project folder
cd "c:\Users\pmdot22\Documents\CV Khansa"

# Start server (Python 3)
python -m http.server 8000

# Or if python doesn't work, try:
py -m http.server 8000
```
Then open: **http://localhost:8000**

**Using Node.js (if installed):**
```powershell
# Navigate to the project folder
cd "c:\Users\pmdot22\Documents\CV Khansa"

# Start server
npx serve .
```
Then open the URL shown (usually **http://localhost:3000**)

**Using VS Code:**
- Install the "Live Server" extension
- Right-click `index.html` → "Open with Live Server"

Press `Ctrl+C` in the terminal to stop the server.
