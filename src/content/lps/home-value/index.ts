import { homeValueConfig as config } from './config';
import { purchaseFlow } from '../../purchase-flow';
import { homeValueItems, homeValueItemsText } from '../../items';

export const homeValue = {
  slug: 'home-value',
  meta: {
    title: `Free In-Home Appraisals in Dallas–Fort Worth | ${config.brand}`,
    description: `Decluttering your home? ${config.brand} assesses bags, watches, jewelry, tableware, and hobby items at home. Free appraisal and travel. One item is enough.`,
    // TODO: remove once the licensed photos are in (public/images/home-value/README.md). Until then the page is live
    // for testing but kept out of search results: it shows watermarked stock previews. A noindex page has no canonical.
    noindex: true,
  },
  contact: {
    call: `Call ${config.brand}`,
    request: 'Request a Visit',
    stickyCall: 'Call',
    phonePending: 'Phone number pending.',
    // The text link under the hero's request button: "or call (877) 745-7677".
    callInline: 'or call',
  },
  hero: {
    label: 'Free in-home appraisals in Dallas–Fort Worth',
    headline: "Before you clear it out, find out what it's worth.",
    // Each point has a line icon in the page (src/pages/home-value.astro), in this order.
    reassurances: ['Free appraisal and travel.', 'One item is enough.', "Just curious? That's welcome."],
    // Stock photos: sources and licenses are listed in public/images/home-value/README.md.
    image: { src: '/images/home-value/garage-boxes.jpg', width: 1000, height: 667, alt: 'Photo of garage shelves stacked with boxes and storage bins.' },
    caption: 'Photo for illustration only.',
    // The same line as the Gold LP's hero. The registration number beside it comes from config.registration.
    listing: `Part of ${config.group.name} (Tokyo: 7685)`,
  },
  empathy: {
    heading: 'Sound familiar?',
    // The photos are decorative (empty alt): the sentence on each card says what it is about.
    items: [
      { text: 'You bought it years ago, but hardly use it now.', image: '/images/home-value/hero-c.jpg', width: 1000, height: 667 },
      { text: "It was a gift, and it's still tucked away.", image: '/images/home-value/hero-a.jpg', width: 1000, height: 667 },
      { text: "You used to collect it. Now you're ready to make some room.", image: '/images/home-value/familiar-camera-shelf.jpg', width: 1000, height: 667 },
    ],
    closing: "You don't need to know what it's worth before you get in touch.",
  },
  categories: {
    heading: 'Different kinds of belongings. One visit.',
    items: homeValueItems,
    body: "Start with the items you have in mind. If something else comes to mind while we're there, you can show us that, too.",
    qualification: 'We can assess your items and explain whether we can make a purchase offer.',
    caption: 'Photos for illustration only. This is an appraisal and resale service, not junk removal or a whole-home cleanout.',
  },
  decision: {
    heading: 'Know the value. Then decide.',
    body: 'Hear the offer first. Then keep it, sell it, or simply learn what you have.',
  },
  // The people who visit. Photos are the same portraits /silver uses (public/images/silver/).
  appraisers: {
    heading: 'A professional appraiser works out the value on the day.',
    body: 'Your appraiser looks at your items at home and tells you the appraised amount during the visit.',
    people: [
      { name: 'Yosuke Matsuda', experience: '5 years of experience', image: '/images/silver/yosuke-matsuda.webp', alt: 'Portrait of Yosuke Matsuda, an appraisal professional.' },
      { name: 'Koki Iguchi', experience: '4 years of experience', image: '/images/silver/koki-iguchi.webp', alt: 'Portrait of Koki Iguchi, an appraisal professional.' },
    ],
  },
  // The group note under the appraisers. The purchase count is stated only once its source and reporting period are confirmed (config.group.approved).
  group: {
    heading: 'About the BuySell group',
    body:
      `${config.group.name} is publicly listed in Japan.` +
      (config.group.approved ? ` The group has completed ${config.group.purchaseCount} purchases across ${config.group.regions}.` : ''),
    // A store photo supplied by the client (the one on the group's corporate site). Not a stock photo.
    image: { src: '/images/home-value/store-japan.jpg', width: 1600, height: 1066, alt: 'A BuySell group store in Japan' },
  },
  process: {
    heading: 'How a home visit works',
    steps: [
      // The step photos are decorative (empty alt).
      { title: 'Tell us what you have.', body: `Call ${config.brand} or send a visit request. Our team will contact you to arrange a time.`, image: '/images/home-value/step-call.jpg', width: 667, height: 1000 },
      { title: 'Show us your items at home.', body: 'We assess the items you want us to see. You can add other belongings during the visit.', image: '/images/home-value/step-visit.jpg', width: 1000, height: 667 },
      { title: 'Hear the offer and decide.', body: 'We explain the appraisal. You choose which items, if any, you would like to sell.', image: '/images/home-value/step-appraise.jpg', width: 1000, height: 668 },
      { title: 'If you sell, we collect.', body: purchaseFlow.afterYes, image: '/images/home-value/step-collect.jpg', width: 1000, height: 667 },
    ],
    faqHeading: 'A few things you may be wondering.',
    faqs: [
      { q: 'Can I request a visit for just one item?', a: 'Yes. Visits are available for one item.' },
      { q: 'Can you assess different types of items in the same visit?', a: `Yes. You can show us ${homeValueItemsText}.` },
      { q: 'Can I show you more items during the visit?', a: "Yes. If you think of something else while we're there, you can ask us to assess it." },
      { q: 'What if I only want to know the value?', a: "That's welcome. You do not need to decide to sell before requesting an appraisal." },
      { q: 'How much does the visit cost?', a: 'Appraisal and travel are free.' },
      { q: "What if I don't know what the item is?", a: 'Tell us what you can. You do not need to identify the item or estimate its value before contacting us.' },
      { q: 'Can I ask about an older item or one with signs of use?', a: 'Yes. Tell us about its condition so we can assess it and explain whether we can make a purchase offer.' },
      { q: 'If I decide to sell, what happens next?', a: purchaseFlow.full },
      { q: 'Where do you visit?', a: `We serve ${config.area}. Contact us to confirm your location.` },
      { q: 'Is my appointment confirmed when I send a request?', a: 'No. Your request tells us how to reach you. Our team will contact you to arrange and confirm the appointment.' },
    ],
  },
  final: {
    heading: 'Make some room. Start by finding out what you have.',
    body: `One item or several. Ready to sell or just curious. Talk to ${config.brand} about a free in-home appraisal in Dallas–Fort Worth.`,
    clarification: 'Submitting a request does not confirm an appointment. Our team will confirm the date and time with you.',
  },
  form: {
    heading: 'Request a Visit',
    intro: "Tell us how to reach you and what you'd like us to assess.",
    submit: 'Send Visit Request',
    success: 'Your visit request has been received. Our team will contact you to arrange the visit. Your appointment is not confirmed yet.',
  },
};
