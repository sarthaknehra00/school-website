# Global Autism Learning School 🧩

A modern, professional, and parent-focused website for the **Global Autism Learning School** in Delhi. This platform is designed to build trust and provide comprehensive information about therapy-integrated education for children with autism.

![Website Preview](https://via.placeholder.com/1200x600?text=Global+Autism+Learning+School+Preview)

## 🎯 Project Goal
Transform the online presence from a clinical aesthetic to a warm, nursery-school-centric environment. The website emphasizes holistic development, specialized therapy woven into school hours, and expert care.

## ✨ Key Features
- **School-Focused Content**: Professional rewrite of all copy to emphasize a nurturing school environment rather than a medical clinic.
- **Interactive Facilities Section**: 10 expandable service cards providing detailed explanations of various therapies (Speech, ABA, OT, etc.) and their specific benefits for children with autism.
- **Integrated Inquiry Form**: A functional contact form connected via **EmailJS** to send inquiries directly to `dr.inclusivecare@outlook.com`.
- **Responsive Design**: Mobile-first architecture ensures a seamless experience across all devices.
- **Premium Aesthetics**: Soft pastel color palette, rounded UI elements, watercolor illustrations, and smooth AOS (Animate On Scroll) animations.
- **Proven Experience**: Highlighting a decade of expertise and having helped over 5,000+ children.

## 🛠️ Tech Stack
- **Frontend**: HTML5, CSS3 (Vanilla CSS with Custom Variables), Vanilla JavaScript.
- **Libraries**:
  - [AOS](https://michalsnik.github.io/aos/) (Animations)
  - [Font Awesome](https://fontawesome.com/) (Icons)
  - [Google Fonts](https://fonts.google.com/) (Outfit & Nunito)
  - [EmailJS](https://www.emailjs.com/) (Email Integration)

## 🚀 Setup & Installation
1. **Clone the repository**:
   ```bash
   git clone https://github.com/sarthaknehra00/school-website.git
   ```
2. **Open the project**:
   - Simply open `index.html` in any modern web browser.
   - Or run a local server:
     ```bash
     python -m http.server 8000
     ```

## 📧 EmailJS Configuration
To make the inquiry form send emails directly:
1. Create a free account at [EmailJS](https://www.emailjs.com/).
2. Create an Email Service and an Email Template.
3. Update the credentials in `script.js`:
   ```javascript
   const EMAILJS_PUBLIC_KEY = 'your_public_key';
   const EMAILJS_SERVICE_ID = 'your_service_id';
   const EMAILJS_TEMPLATE_ID = 'your_template_id';
   ```

## 📍 Contact Information
- **Address**: 277, Near Axis Bank, Gagan Vihar, Delhi – 110051
- **Email**: [dr.inclusivecare@outlook.com](mailto:dr.inclusivecare@outlook.com)
- **Phone**: +91 98912 42568 | +91 93134 16228

---
Made with ❤️ for every special child.
