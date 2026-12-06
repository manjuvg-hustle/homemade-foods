/* =========================================================
   PRODUCT CATALOGUE — every product on the website lives here.

   To add a product: copy one whole { ... } block, paste it at the
   end of the list, and change the text. See README.md for a guide.

   - Only `id`, `name`, `status` and `tagline` are required.
     Any section you leave out is simply not shown.
   - status: 'available'   → full page, prices and ordering
             'coming-soon' → shown as "Coming soon" with a
                             "Tell me when it's ready" button
   - `seo` (optional) sets the Google title/description for the page.
   - After editing, run:  node tools/build.mjs   (GitHub also runs it
     automatically when you push.)
   - Images are optional. Without one, the site draws a jar in the
     product's colour with its name on the label.
   ========================================================= */
window.PRODUCTS = [
  /* ------------------------------------------------------ */
  {
    id: 'puliyogare-gojju',
    status: 'available',
    name: 'Puliyogare Gojju',
    shortName: 'Gojju',
    kicker: 'Andhra style',
    highlight: 'Gojju',               // word in the name to underline
    native: [
      { lang: 'kn', text: 'ಪುಳಿಯೋಗರೆ ಗೊಜ್ಜು' },
      { lang: 'te', text: 'పులిహోర' },
    ],
    aka: 'Also known as pulihora or chintapandu pulihora paste',
    // Search engines & link previews (optional; falls back to name + tagline)
    seo: {
      title: 'Puliyogare Gojju (Pulihora Paste) – Homemade Tamarind Rice Mix',
      description: 'Homemade Andhra-style puliyogare gojju (pulihora / tamarind rice paste) made with pure jaggery, hand-roasted spices and no preservatives. Mix 2 spoons into hot rice. 100 g from ₹69 – order on WhatsApp.',
      category: 'Tamarind rice paste',
    },
    tagline: 'Tamarind rice paste. Two spoons into hot rice and lunch is ready in five minutes.',
    intro: 'Tamarind rice paste, slow-cooked with pure jaggery and hand-roasted spices. <strong>Two spoons into hot rice — lunch is ready in five minutes.</strong>',
    color: '#C0321F',                  // accent colour for this product
    tint: '#F8CFC4',                   // soft background tint
    image: { src: 'assets/img/products/puliyogare-gojju/hero.webp', width: 650, height: 274, alt: 'Illustration of a clay pot of dark tamarind gojju surrounded by tamarind pods, jaggery cubes, red chillies, dals and peanuts' },
    chips: ['Spicy · Tangy · Sweet', 'made with love!'],
    badges: ['100% veg', 'No preservatives', 'Pure jaggery', 'Fresh every week'],
    marquee: ['No preservatives', 'No colour', 'Pure jaggery, never sugar', 'Cooked fresh every week', 'Traditional Andhra recipe', 'Ready in 5 minutes'],

    howTo: {
      eyebrow: 'Two spoons · Five minutes',
      title: 'Lunch, sorted. No 45-minute cooking.',
      lead: "One 100 g box serves two people. That's it — that's the recipe.",
      steps: [
        { title: 'Cook your rice', text: 'Any rice works. Let it cool slightly so the grains stay separate.' },
        { title: 'Mix in two spoons', text: 'Two spoons of gojju per cup of rice. Add more if you like it tangier.' },
        { title: "Eat like it's a festival", text: 'Temple-style pulihora for the lunchbox, the train journey or a lazy dinner.' },
      ],
      image: { src: 'assets/img/products/puliyogare-gojju/how-to.webp', width: 340, height: 204, alt: 'Illustration of a spoon of gojju being mixed into a bowl of hot white rice' },
      caption: 'just 2 spoons!',
    },

    ingredients: {
      eyebrow: 'What goes in the kadai',
      title: 'Real ingredients you can pronounce',
      lead: 'Every batch is roasted, ground and cooked down by hand until the oil floats — the old way.',
      items: [
        { name: 'Tamarind', text: 'Squeezed by hand for that deep, puckery sourness.', img: 'assets/img/ingredients/tamarind.webp', tint: '#F3D9BF' },
        { name: 'Pure jaggery', text: 'Never white sugar. Rounds off the tang with a mellow sweetness.', img: 'assets/img/ingredients/jaggery.webp', tint: '#FBE3B8' },
        { name: 'Dried red chillies', text: 'Fried in oil for heat that builds, Andhra style.', img: 'assets/img/ingredients/chilli.webp', tint: '#F8CFC4' },
        { name: 'Chana & urad dal', text: 'Roasted golden, then ground with coriander seeds.', img: 'assets/img/ingredients/dal.webp', tint: '#F6E6B5' },
        { name: 'Sesame seeds', text: 'Toasted for the nutty aroma that makes it pulihora.', img: 'assets/img/ingredients/sesame.webp', tint: '#EFE6D2' },
        { name: 'Groundnut tadka', text: 'Peanuts, mustard and chana dal crackled in oil. Plus rock salt.', img: 'assets/img/ingredients/peanut.webp', tint: '#D9EBCF' },
      ],
    },

    compare: {
      us: { title: 'Our gojju', items: ['Pure jaggery', 'No preservatives, no added colour', 'Cooked fresh every week, in small batches', 'Sealed naturally with a layer of oil'] },
      them: { title: 'Typical factory paste', items: ['Sugar ahead of jaggery', 'Acidity regulators & stabilisers', 'Made months before it reaches you', 'Flat, one-note flavour'] },
    },

    pricing: {
      lead: "Cooked to order, packed fresh. Add what you need and we'll tell you when the next batch is ready.",
      packs: [
        { size: '100 g', label: '100 g box', price: 69, meta: ['Serves 2 people', 'Perfect to try it out'] },
        { size: '250 g', label: '250 g box', price: 169, meta: ['Serves 5 people', 'A week of lunchboxes'], ribbon: 'Most popular', featured: true },
        { size: '500 g', label: '500 g box', price: 335, meta: ['Serves 10 people', 'For big families & trips'], ribbon: 'Best value' },
      ],
    },

    audience: {
      title: 'Anyone who misses home food',
      items: [
        { icon: 'home', title: 'Busy families', text: 'School lunchboxes and weeknight dinners with real home taste — minus the 45 minutes.', accent: 'var(--c-chilli)' },
        { icon: 'bag', title: 'Away from home', text: 'Students and professionals in PGs and hostels. All you need is a rice cooker.', accent: 'var(--c-saffron)' },
        { icon: 'heart', title: 'Elders cooking for two', text: 'Familiar taste, honest ingredients, and no standing at the stove.', accent: 'var(--c-curry)' },
        { icon: 'train', title: 'Journeys & temple trips', text: 'Classic travel pulihora that needs no reheating. Pack it and go.', accent: 'var(--c-tamarind)' },
      ],
    },

    posters: [
      { src: 'assets/img/products/puliyogare-gojju/poster-illustrated.webp', width: 768, height: 1223, alt: 'Illustrated poster: Andhra Puliyogare Gojju, prices and order numbers' },
      { src: 'assets/img/products/puliyogare-gojju/poster-classic.webp', width: 900, height: 1207, alt: 'Classic cream poster for Puliyogare Gojju with jar illustration and price boxes' },
    ],

    faq: [
      { q: 'How much gojju do I use?', a: 'About two spoons per cup of cooked rice. A 100 g box makes enough pulihora for two people. Adjust to taste — some like it extra tangy.' },
      { q: 'How should I store it?', a: "Always use a clean, dry spoon and keep it refrigerated after opening. The layer of oil on top protects the gojju — don't stir it away." },
      { q: 'Is it very spicy?', a: "It's Andhra style, so it has a proper kick balanced by tamarind and jaggery. Tell us when you order if you'd like it milder and we'll let you know what's possible for the next batch." },
      { q: 'Does it contain allergens?', a: "Yes — it contains <strong>peanuts (groundnuts)</strong>, <strong>sesame</strong> and <strong>mustard</strong>. It's 100% vegetarian." },
    ],
  },

  /* ------------------------------------------------------ */
  {
    id: 'groundnut-pudi',
    status: 'available',
    name: 'Groundnut Pudi',
    shortName: 'Pudi',
    kicker: 'Andhra style',
    highlight: 'Pudi',
    native: [
      { lang: 'kn', text: 'ಶೇಂಗಾ ಚಟ್ನಿ ಪುಡಿ' },
      { lang: 'te', text: 'పల్లీ పొడి' },
    ],
    aka: 'Also known as palli podi, senga pudi or shenga chutney pudi',
    seo: {
      title: 'Groundnut Chutney Pudi (Palli Podi) – Homemade Peanut Chutney Powder',
      description: 'Homemade Andhra-style groundnut chutney pudi (palli podi, shenga chutney powder): 80% roasted peanut, pure jaggery and fresh garlic. No preservatives. For idli, dosa and rice. 100 g from ₹69 – order on WhatsApp.',
      category: 'Chutney powder',
    },
    tagline: 'Roasted peanut chutney powder. 80% groundnut, sweetened with jaggery, sharpened with fresh garlic.',
    intro: 'Roasted peanut chutney powder, ground fresh at home. Eighty percent groundnut, sweetened with jaggery and sharpened with fresh garlic. <strong>Just five ingredients — no filler, no preservatives.</strong>',
    color: '#B4661E',
    tint: '#F6DDB4',
    image: { src: 'assets/img/products/groundnut-pudi/hero.webp', width: 660, height: 430, alt: 'Illustration of a glass jar of golden groundnut pudi surrounded by peanuts, garlic, jaggery, chilli powder and idlis on a banana leaf' },
    chips: ['Nutty · Garlicky · Spicy', 'ground fresh!'],
    badges: ['100% veg', '80% groundnut', 'Pure jaggery', 'No preservatives'],
    marquee: ['80% groundnut, no filler', 'Pure jaggery, never sugar', 'Fresh garlic cloves', 'No preservatives, no colour', 'Ground fresh in small batches', 'Just five ingredients'],

    howTo: {
      eyebrow: 'Sprinkle · Mix · Enjoy',
      title: 'Breakfast, lunch and the lunchbox — sorted.',
      lead: 'One 100 g pack lasts a week for two people.',
      steps: [
        { title: 'With hot rice', text: 'Mix two spoons into hot rice with a spoon of ghee. Comfort food in a minute.' },
        { title: 'With idli & dosa', text: 'Stir in a little oil or ghee for an instant chutney — no grinding at 7 a.m.' },
        { title: 'Chapati & curd rice', text: 'Sprinkle on chapati rolls or curd rice for a tasty lunchbox.' },
      ],
      image: { src: 'assets/img/products/groundnut-pudi/how-to.webp', width: 234, height: 126, alt: 'Illustration of idlis sprinkled with groundnut pudi on a banana leaf with a bowl of ghee' },
      caption: 'with ghee!',
    },

    ingredients: {
      eyebrow: 'Five ingredients, nothing else',
      title: 'Mostly groundnut. Honestly.',
      lead: 'Most shop podi is bulked out with dal, copra or rice flour. Ours is about 80% roasted groundnut, ground in small batches so it stays loose and fragrant.',
      items: [
        { name: 'Groundnuts', text: 'Roasted until golden. About 80% of every pack.', img: 'assets/img/ingredients/peanut.webp', tint: '#F6E6B5' },
        { name: 'Pure jaggery', text: 'Dried and ground separately so the powder stays loose.', img: 'assets/img/ingredients/jaggery.webp', tint: '#FBE3B8' },
        { name: 'Fresh garlic', text: 'Real cloves fried crisp — not garlic powder.', img: 'assets/img/ingredients/garlic.webp', tint: '#EFE6D2' },
        { name: 'Red chilli powder', text: 'Heat that builds slowly, Andhra style.', img: 'assets/img/ingredients/chilli-powder.webp', tint: '#F8CFC4' },
        { name: 'Salt', text: 'Just enough to bring it all together.', tint: '#E4EAF0' },
      ],
    },

    compare: {
      us: { title: 'Our pudi', items: ['About 80% groundnut, no filler', 'Just five ingredients', 'Sweetened with jaggery', 'Fresh garlic cloves', 'Ground fresh in small batches, no preservatives'] },
      them: { title: 'Typical shop podi', items: ['30–50% groundnut, bulked with dal, copra or rice flour', '8–14 ingredients, often anti-caking agents', 'Refined sugar, or none', 'Dried garlic powder', 'Ground months before you eat it'] },
    },

    pricing: {
      lead: "Ground fresh in small batches and sealed in moisture-proof packs. The packing date is written on every pack.",
      packs: [
        { size: '100 g', label: '100 g pack', price: 69, meta: ['Lasts a week for two', 'Perfect to try it out'] },
        { size: '250 g', label: '250 g pack', price: 169, meta: ['For a family of 3–4', 'Weeks of breakfasts'], ribbon: 'Most popular', featured: true },
        { size: '500 g', label: '500 g pack', price: 335, meta: ['For big families', 'Great for gifting'], ribbon: 'Best value' },
      ],
    },

    audience: {
      title: 'Made for everyday tables',
      items: [
        { icon: 'sun', title: 'Busy mornings', text: 'A breakfast side for idli and dosa without making fresh chutney at 7 a.m.', accent: 'var(--c-saffron)' },
        { icon: 'bag', title: 'Lunchbox parents', text: 'Curd rice and chapati rolls the kids actually finish.', accent: 'var(--c-chilli)' },
        { icon: 'heart', title: 'Home-taste lovers', text: 'Tastes like the tin your mother sends — any time you want it.', accent: 'var(--c-curry)' },
        { icon: 'gift', title: 'Gifts & parcels', text: 'A dry powder that travels well — perfect to send to family far away.', accent: 'var(--c-tamarind)' },
      ],
    },

    posters: [
      { src: 'assets/img/products/groundnut-pudi/poster-illustrated.webp', width: 765, height: 990, alt: 'Illustrated poster: Home-made Andhra Groundnut Pudi, prices and order numbers' },
      { src: 'assets/img/products/groundnut-pudi/poster-classic.webp', width: 900, height: 1217, alt: 'Classic cream poster for Groundnut Pudi with jar illustration and price boxes' },
    ],

    faq: [
      { q: 'How do I eat it?', a: 'Mix two spoons into hot rice with ghee, or stir a spoon into a little oil or ghee to serve with idli, dosa or chapati.' },
      { q: 'How long does it keep?', a: 'Best before 60 days from the packing date written on the pack. Store it in a cool, dry place and always use a dry spoon. Once opened, keep it airtight — refrigerating it keeps it fresh longer.' },
      { q: 'Does it contain garlic or onion?', a: 'It contains fresh garlic. There is no onion.' },
      { q: 'Does it contain allergens?', a: "Yes — it <strong>contains peanuts (groundnuts)</strong>. It's 100% vegetarian." },
    ],
  },

  /* ------------------------------------------------------
     COMING SOON — change status to 'available' and fill in
     the details (copy sections from a product above) when ready.
     ------------------------------------------------------ */
  { id: 'huri-kale-pudi', status: 'coming-soon', name: 'Huri Kale Pudi', shortName: 'Huri Kale', tagline: 'Roasted gram chutney powder.', color: '#C98A2B', tint: '#F8E6C2' },
  { id: 'kobri-pudi', status: 'coming-soon', name: 'Kobri Pudi', shortName: 'Kobri', tagline: 'Dry coconut chutney powder.', color: '#8A6A4A', tint: '#F1E7DA' },
  { id: 'dhaniya-pudi', status: 'coming-soon', name: 'Dhaniya Pudi', shortName: 'Dhaniya', tagline: 'Coriander seed chutney powder.', color: '#7C7A2A', tint: '#EDEBC8' },
  { id: 'karbevu-pudi', status: 'coming-soon', name: 'Karbevu Pudi', shortName: 'Karbevu', tagline: 'Curry leaf chutney powder.', color: '#2F7A3A', tint: '#D9EBCF' },
];
