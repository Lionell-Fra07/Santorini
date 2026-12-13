export const restaurant = {
  name: 'Santorini', subtitle: 'Mediterranean Kitchen & Bar',
  address: '18 Kloof Street, Gardens, Cape Town, 8001', phone: '+27 21 422 0184', email: 'hello@santorinict.example',
  hours: [['Mon – Thu', '12:00 – 22:00'], ['Fri – Sat', '12:00 – 23:00'], ['Sunday', '12:00 – 21:00']],
  map: 'https://maps.google.com/maps?q=Kloof%20Street%20Cape%20Town&t=&z=15&ie=UTF8&iwloc=&output=embed',
}

export const photos = {
  hero: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=2200&q=88',
  table: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=85',
  pasta: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=85',
  pizza: 'https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=900&q=85',
  seafood: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=900&q=85',
  dessert: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=85',
  ingredients: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=85',
  interior: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1100&q=85',
  chef: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=1000&q=85',
  wine: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=900&q=85',
  olive: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85',
  table2: 'https://images.unsplash.com/photo-1515003197210-e0cd7184f8b5?auto=format&fit=crop&w=900&q=85',
}

export type MenuItem = { name: string; description: string; price: number; image: string; category: string; tags?: string[]; badge?: string }
export const menuItems: MenuItem[] = [
  { name: 'Burrata & Heirloom Tomato', description: 'Creamy burrata, sun-ripened tomato, basil oil, grilled sourdough.', price: 145, image: photos.olive, category: 'Starters', tags: ['Vegetarian'], badge: 'A favourite' },
  { name: 'Charred Courgettes', description: 'Lemon labneh, toasted almonds, fresh mint and warm flatbread.', price: 110, image: photos.ingredients, category: 'Starters', tags: ['Vegetarian', 'Gluten-free option'] },
  { name: 'Wood-fired Margherita', description: 'San Marzano tomato, fior di latte, basil and extra virgin olive oil.', price: 165, image: photos.pizza, category: 'Pizza', tags: ['Vegetarian'], badge: 'From the oven' },
  { name: 'Prosciutto & Fig Pizza', description: 'Slow-roasted fig, prosciutto, gorgonzola dolce and wild rocket.', price: 210, image: photos.pizza, category: 'Pizza' },
  { name: 'Linguine al Limone', description: 'Silky lemon cream, parmesan, cracked pepper and garden herbs.', price: 185, image: photos.pasta, category: 'Pasta', tags: ['Vegetarian'], badge: 'A favourite' },
  { name: 'Slow-braised Lamb Ragù', description: 'Hand-cut pappardelle, fall-apart Karoo lamb, pecorino.', price: 235, image: photos.pasta, category: 'Pasta' },
  { name: 'Line-caught Kingklip', description: 'Grilled over coals with caper brown butter, greens and lemon.', price: 295, image: photos.seafood, category: 'Seafood', tags: ['Gluten-free'], badge: 'Chef’s pick' },
  { name: 'Seafood Orzo', description: 'Prawns, mussels and calamari in a saffron tomato broth.', price: 275, image: photos.seafood, category: 'Seafood' },
  { name: 'Sunday Roast Chicken', description: 'Free-range chicken, rosemary potatoes, salsa verde and pan jus.', price: 245, image: photos.table2, category: 'Mains', tags: ['Gluten-free'] },
  { name: 'Grilled Aubergine', description: 'Pomegranate molasses, whipped feta, lentils and dill.', price: 195, image: photos.olive, category: 'Mains', tags: ['Vegetarian', 'Gluten-free'], badge: 'Plant based' },
  { name: 'Olive Oil Cake', description: 'Blood orange, softly whipped mascarpone and pistachio.', price: 95, image: photos.dessert, category: 'Desserts', tags: ['Vegetarian'] },
  { name: 'Panna Cotta', description: 'Vanilla bean cream, seasonal berries and almond biscotti.', price: 90, image: photos.dessert, category: 'Desserts', tags: ['Gluten-free'] },
  { name: 'Santorini Spritz', description: 'Aperitivo, citrus, bubbles and a splash of soda.', price: 125, image: photos.wine, category: 'Drinks' },
  { name: 'Rosemary & Grapefruit Fizz', description: 'Fresh grapefruit, rosemary syrup, lime and sparkling water.', price: 75, image: photos.wine, category: 'Drinks', tags: ['Non-alcoholic'] },
]

export const testimonials = [
  { quote: 'A little corner of the Mediterranean in Cape Town. Every plate felt thoughtful, and the evening somehow lasted exactly as long as it should.', name: 'Amara Jacobs', place: 'Cape Town', stars: 5 },
  { quote: 'The kind of place you save for a special occasion, then realise you want to come back every week.', name: 'Luca van der Merwe', place: 'Local guide', stars: 5 },
  { quote: 'Beautiful food, gracious service and a room with such a lovely hum to it. The lemon linguine is unforgettable.', name: 'Mia Petersen', place: 'Cape Town', stars: 5 },
]

export const galleryPhotos = [
  { src: photos.pasta, alt: 'Fresh handmade pasta with herbs', caption: 'Pasta, made slowly' },
  { src: photos.interior, alt: 'Warmly lit restaurant interior', caption: 'A table waiting for you' },
  { src: photos.seafood, alt: 'Fresh grilled fish with lemon', caption: 'From the Cape coast' },
  { src: photos.wine, alt: 'Wine poured for dinner', caption: 'Stay for one more' },
  { src: photos.pizza, alt: 'Wood-fired pizza with fresh toppings', caption: 'Straight from the oven' },
  { src: photos.table, alt: 'An elegant dinner setting', caption: 'Evenings at Santorini' },
  { src: photos.dessert, alt: 'Seasonal dessert with berries', caption: 'A sweet ending' },
  { src: photos.olive, alt: 'A fresh Mediterranean salad', caption: 'Market greens' },
]
