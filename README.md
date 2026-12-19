# Edayan Educ-Tour Cebu

A responsive Next.js App Router portfolio for an educational tour. Built with TypeScript, CSS, React, and Lucide icons.

## Requirements
- Node.js 18.18+ (Node 20 LTS recommended)
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

For a production build:

```bash
npm run build
npm start
```

## Project structure

```text
edayan-educ-tour-cebu/
├── app/
│   ├── globals.css       # Complete responsive design and color palette
│   ├── layout.tsx        # Metadata and root layout
│   └── page.tsx          # Home page
├── components/
│   └── Portfolio.tsx     # Interactive portfolio sections
├── data/
│   └── content.ts        # Gallery, journal, and certificate content
├── public/               # Add your local images and documents here
├── next.config.ts
├── package.json
└── README.md
```

## Customize your portfolio

### 1. Replace the sample gallery photos
Open `data/content.ts`. Update each gallery item's `title`, `location`, `description`, and `image`.

You can use a local image by placing it in `public/images/` and setting the image path to `/images/your-photo.jpg`. For local images, update the `src` values in `components/Portfolio.tsx` too if you want to replace the hero and about images.

### 2. Add your certificates
- Put certificate images in `public/certificates/` (create the folder).
- Put certificate PDFs in `public/certificates/` as well.
- Update the `certificates` array in `data/content.ts` with the real title, issuer, date, and description.
- To display a real certificate image in the preview modal, extend the certificate object with an `image` property and render that image inside the modal. The current modal is a placeholder, ready for your real certificate details.

### 3. Write your journals
Edit the `journals` array in `data/content.ts`. Replace the sample dates, titles, excerpts, and tags with your actual daily experiences and reflections.

### 4. Update your personal details
Open `components/Portfolio.tsx` and change “Richard Edayan”, course details (if desired), and the About section text.

### 5. Change the year
Search for `2026` in `components/Portfolio.tsx` and replace it with your tour year.

## Deployment
Push the project to GitHub, import the repository into Vercel, and deploy using the default Next.js settings.

## Notes
- The included Unsplash photos are temporary visual placeholders, not actual Cebu tour photographs.
- Replace all sample text and photos with your own tour content before submitting.
- The site is responsive and includes mobile navigation, gallery category filters, certificate detail modals, and smooth anchor navigation.
