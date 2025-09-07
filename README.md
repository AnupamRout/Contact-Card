# Digital Contact Card & Portfolio

This is a modern, responsive, and installable Progressive Web App (PWA) that serves as a personal digital contact card. It's designed to be a central hub for all my social links, contact information, and professional portfolio, with a clean, minimal aesthetic and several interactive features.

---

## ✨ Features

- **Progressive Web App (PWA)**: Installable on any device (Desktop or Mobile) for a native app-like experience and offline access.
- **Dark/Light Mode**: A theme toggle for user preference.
- **One-Click Contact Info**: Easy access to call, email, and WhatsApp.
- **vCard Support**: Download my contact details directly to your phone with a ".vcf" file.
- **Multiple QR Code Options**: Generate a QR code for the website URL, a direct WhatsApp message, or the full vCard contact.
- **Animated Stats**: Scroll-triggered counters highlight key achievements like projects completed and years of experience.
- **Expandable About Section**: A "Read more/less" toggle reveals a full bio without cluttering the UI.
- **Social Sharing Ready**: Includes Open Graph and Twitter Card meta tags for rich previews when shared on social media.
- **Fun Fact Easter Egg**: A hidden feature that shows a random fun fact when you press the "A" key.
- **Simple Analytics**: Uses `localStorage` to track page views and shares (client-side only).

---

## 🛠️ Technologies Used

- **HTML5**: For the core structure and content.
- **CSS3**: For styling, theming (using CSS Variables), and animations.
- **JavaScript (ES6+)**: For all interactivity, including the QR code generator, PWA features, and animations.
- **Service Workers**: To enable offline functionality and caching of assets.
- **qrcode.js**: A third-party library used for generating QR codes dynamically.

---

## 🚀 How to Run Locally

To get a local copy up and running, follow these simple steps.

1.  **Clone the repository:**
    ```sh
    git clone https://github.com/your-username/your-repository-name.git
    ```
2.  **Navigate to the project directory:**
    ```sh
    cd your-repository-name
    ```
3.  **Open in your browser:**
    *   Simply open the `index.html` file directly in your web browser.
    *   For the best experience (especially to test the PWA features), use a local server. If you have VS Code, the **Live Server** extension is a great option.

---

## 部署 on GitHub Pages

You can deploy this project to your own GitHub Pages for free.

1.  **Push to GitHub**: Make sure your code is pushed to a public GitHub repository.
2.  **Go to Repository Settings**: In your repository, click on the **"Settings"** tab.
3.  **Navigate to Pages**: In the left-hand menu, click on **"Pages"**.
4.  **Configure the Source**: Under the "Build and deployment" section, select **"Deploy from a branch"** as the source.
5.  **Select the Branch**: Choose the `main` (or `master`) branch and keep the folder as `/root`. Click **"Save"**.
6.  **Done!**: After a few minutes, your site will be live at `https://your-username.github.io/your-repository-name/`.

---

## 📄 How It Was Built

This project was built iteratively, starting with a basic HTML structure and progressively adding features to enhance its functionality and user experience.

1.  **Foundation**: Started with a semantic HTML5 structure for the card and styled it with modern CSS, including a dark theme and responsive design.
2.  **Interactivity**: Added JavaScript to implement core features like the vCard generation, QR code modal, and the "Copy Links" button.
3.  **PWA Conversion**: Transformed the project into a Progressive Web App by adding a `manifest.json` file and a `service-worker.js`. This made the site installable and available offline.
4.  **Dynamic Content**: Implemented client-side features like the animated stats counters (triggered by an Intersection Observer) and the expandable "About Me" section.
5.  **Finishing Touches**: Added the fun fact Easter egg, social sharing meta tags, and a subtle hint to improve discoverability and engagement.

---

## 🔮 Optional Improvements

If you fork this project, here are some ideas for features you could add:

- **More Themes**: Add a color palette switcher to let users choose from multiple themes.
- **Contact Form**: Integrate a simple contact form using a backend service like Formspree or Netlify Forms.
- **CMS Integration**: Manage the links, stats, and text content through a headless CMS.
- **Add Tests**: Implement unit or integration tests for the JavaScript functionality.
