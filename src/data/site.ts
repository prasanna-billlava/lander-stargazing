// Edit this file to change the words on the page.
// The business below is sample content: replace the name, prices and contact details.
export const site = {
  name: 'Dark Hill',
  title: 'Dark Hill stargazing nights',
  description: 'Small-group stargazing evenings with a guide, large telescopes and hot drinks.',
  headline: 'See Saturn’s rings with your own eyes',
  intro: 'A two-hour evening on a dark hilltop, with a guide, two large telescopes and a flask of something hot.',
  email: 'nights@example.com',
  price: '$38',
  priceNote: 'per person, under-12s half price',
  sights: [
    { name: 'The Moon', text: 'Crater walls and mountain shadows, sharpest along the line between day and night.', kind: 'moon' },
    { name: 'Saturn', text: 'Small, sharp and unmistakably ringed. Titan is usually visible beside it.', kind: 'saturn' },
    { name: 'The Pleiades', text: 'A cluster that looks like six or seven stars by eye, and dozens through the lens.', kind: 'cluster' },
  ],
  sightsNote: 'What is up changes with the season and the Moon. Your guide picks the best targets on the night.',
  evening: [
    { time: 'Dusk', title: 'Meet at the gate', text: 'Park, layer up and walk ten minutes to the top.' },
    { time: '+20 min', title: 'Let your eyes adjust', text: 'Lights off. We trace constellations while the faint stars appear.' },
    { time: '+45 min', title: 'Telescope time', text: 'Everyone gets unhurried turns at both eyepieces.' },
    { time: '+2 hours', title: 'Walk down together', text: 'Red torches provided, so you keep your night vision.' },
  ],
  included: ['A guide for every ten guests', 'Two large telescopes', 'Blankets and red torches', 'Hot chocolate or tea'],
  faqs: [
    { q: 'What if it is cloudy?', a: 'We decide by 3pm and email everyone. You choose a new date or a full refund.' },
    { q: 'Do I need any experience?', a: 'None. The guide sets up and points the telescopes, you just look.' },
    { q: 'Can children come?', a: 'Yes, from age six. Evenings run late in summer, so winter suits younger ones best.' },
  ],
};
