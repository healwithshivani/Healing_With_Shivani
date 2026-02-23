# Shivani Shukla – Counseling Psychologist Portfolio

A calm, professional one-page portfolio for GitHub Pages.  
**Goal:** Visitors feel safe and calmer after reading. Tone: gentle, empathetic, professional, trustworthy.

---

## What you need to do before going live

### 1. Your professional photo
- Your photo is already set as **`images/profile-picture.png`** in the site.
- To change it, replace the file in the **`images`** folder or update the `src` in `index.html`.

### 2. Set up the contact form (Formspree)
The form uses [Formspree](https://formspree.io) so messages are sent to your email without a backend.

1. Go to [formspree.io](https://formspree.io) and create a free account.
2. Create a new form. Formspree will give you a form URL like:  
   `https://formspree.io/f/xxxxxx`
3. In **`index.html`**, find this line:
   ```html
   <form class="contact-form" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   ```
4. Replace **`YOUR_FORM_ID`** with the ID from your Formspree URL (the part after `/f/`).  
   Example: if your URL is `https://formspree.io/f/abc123`, use `action="https://formspree.io/f/abc123"`.

### 3. Add your email address
In **`index.html`**, search for **`your.email@example.com`** and replace it with your professional email in both places:
- The visible “reach me directly” link.
- (Optional) You can also set up Formspree to send submissions to this same email.)

### 4. Add your video (optional)
In **`index.html`**, find the **“Before We Begin”** section and the `<iframe>` tag.  
- If you host the video on **YouTube**: upload the video, then use **Share → Embed**. Copy the `src` URL from the iframe (e.g. `https://www.youtube.com/embed/VIDEO_ID`).
- Paste that URL into the `src=""` of the iframe.  
- You can remove the line that says “Add your video link in the HTML” once the video is there.

---

## How to add or edit testimonials

Testimonials are in **`index.html`** in the **“What Clients Say”** section. Each one is a small block you can copy and paste.

**To add a new testimonial:**

1. Open **`index.html`** in any text editor.
2. Find the testimonials section (search for **“What Clients Say”** or **“TESTIMONIAL”**).
3. Copy one full block, from the line that says  
   `<!-- ========== TESTIMONIAL 2 – Copy this whole block to add more ==========`  
   through  
   `<!-- ========== END TESTIMONIAL 2 ==========`
4. Paste that block **before** the closing `</div>` of the `testimonials-grid` (e.g. right after the last `<!-- END TESTIMONIAL 3 -->`).
5. Edit the quote and the initials:
   - Change the text inside the first `<p class="testimonial-text">` (the quote).
   - Change the second `<p class="testimonial-author">` (e.g. `— A.K.` to `— Your.Initials`).

**Example of one testimonial block:**

```html
<!-- ========== TESTIMONIAL 4 – Copy this whole block to add more ========== -->
<div class="testimonial-card">
  <p class="testimonial-text">"Your new quote here."</p>
  <p class="testimonial-author">— X.Y.</p>
</div>
<!-- ========== END TESTIMONIAL 4 ========== -->
```

You can add as many as you like; the layout will adjust.

---

## Editing other text

All visible text is in **`index.html`**. You can edit:
- Headlines and section titles
- “About Me”, “Who I Help”, “My Approach”, “Services”, “Credentials”
- Contact reassurance line
- Any paragraph or list item

Use **Find** (Ctrl+F / Cmd+F) to search for a phrase and change it. No technical knowledge needed; just edit the words between the tags and save the file.

---

## Deploying on GitHub Pages

1. Create a new repository on GitHub (e.g. `shivani-shukla` or `yourusername.github.io`).
2. Upload all project files (e.g. drag-and-drop or use GitHub Desktop):
   - `index.html` (in the root of the repo)
   - `css/` folder (with `style.css`)
   - `js/` folder (with `main.js`)
   - `images/` folder (with `photo.jpg`)
3. In the repo: **Settings → Pages**.
4. Under **Source**, choose **Deploy from a branch**.
5. Branch: **main** (or **master**), folder: **/ (root)**. Save.
6. After a minute or two, your site will be at:  
   `https://yourusername.github.io/repository-name/`  
   If the repo is named `yourusername.github.io`, the site will be at:  
   `https://yourusername.github.io`

---

## File structure

```
portfolio/
├── index.html       ← All content and testimonials (edit this most)
├── css/
│   └── style.css    ← Colors and layout (optional to change)
├── js/
│   └── main.js      ← Smooth scroll and fade-in (no need to edit)
├── images/
│   └── photo.jpg    ← Your professional photo
└── README.md        ← This file
```

---

## No build step

This is a static site. You do **not** need to run any commands or install anything.  
Edit `index.html` (and optionally `css/style.css`), then push to GitHub to update the live site.

If you want to preview locally: open **`index.html`** in your browser, or use a simple local server if you have one.
