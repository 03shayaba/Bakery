import heroVintageCake from '../assets/images/hero-vintage-cake.jpg'
import heroChocolateCake from '../assets/images/hero-chocolate-cake.jpg'
import heroBentoCupcakes from '../assets/images/hero-bento-cupcakes.jpg'
import catCupcakes from '../assets/images/cat-cupcakes.jpg'
import catBrownies from '../assets/images/cat-brownies.jpg'
import catBento from '../assets/images/cat-bento.jpg'
import catChocolates from '../assets/images/cat-chocolates.jpg'
import catMuffins from '../assets/images/cat-muffins.jpg'
import catRedVelvet from '../assets/images/cat-red-velvet.jpg'
import aboutBaking from '../assets/images/about-baking.jpg'

export const GALLERY_CATEGORIES = [
  'All',
  'Cakes',
  'Mini Cakes',
  'Cupcakes',
  'Brownies',
  'Muffins',
  'Chocolates',
]

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    title: 'Vintage Cherry Piping Cake',
    category: 'Cakes',
    image: heroVintageCake,
    aspect: 'aspect-[4/5]',
    caption: 'Blush buttercream Lambeth-style piping with fresh glossy cherries.',
  },
  {
    id: 'gal-2',
    title: 'Dark Ganache Drip Celebration',
    category: 'Cakes',
    image: heroChocolateCake,
    aspect: 'aspect-square',
    caption: 'Velvety chocolate truffle drip topped with berries and gold accents.',
  },
  {
    id: 'gal-3',
    title: 'Piping Buttercream by Hand',
    category: 'Cakes',
    image: aboutBaking,
    aspect: 'aspect-[4/5]',
    caption: 'Fresh small-batch frosting straight from the home studio turntable.',
  },
  {
    id: 'gal-4',
    title: 'Rose & Vanilla Cupcake Box',
    category: 'Cupcakes',
    image: catCupcakes,
    aspect: 'aspect-square',
    caption: 'Swirled eggless cupcakes finished with dried rose petals.',
  },
  {
    id: 'gal-5',
    title: 'Pastel Mini Cake & Cupcake Set',
    category: 'Mini Cakes',
    image: heroBentoCupcakes,
    aspect: 'aspect-[4/5]',
    caption: 'A delicate gift set for intimate birthdays and surprises.',
  },
  {
    id: 'gal-6',
    title: 'Crinkle-Top Fudgy Brownies',
    category: 'Brownies',
    image: catBrownies,
    aspect: 'aspect-square',
    caption: 'Rich dark chocolate slabs with flaky sea salt finish.',
  },
  {
    id: 'gal-7',
    title: 'Minimalist Cream Mini Cake',
    category: 'Mini Cakes',
    image: catBento,
    aspect: 'aspect-[4/5]',
    caption: 'Dainty piped borders packed neatly inside a kraft gift box.',
  },
  {
    id: 'gal-8',
    title: 'Ribboned Truffle Gift Box',
    category: 'Chocolates',
    image: catChocolates,
    aspect: 'aspect-square',
    caption: 'Handcrafted chocolate bonbons wrapped for festive gifting.',
  },
  {
    id: 'gal-9',
    title: 'Burgundy Red Velvet Slice',
    category: 'Cakes',
    image: catRedVelvet,
    aspect: 'aspect-square',
    caption: 'Deep cocoa velvet layers paired with cream cheese frosting.',
  },
  {
    id: 'gal-10',
    title: 'Golden Bakery Muffins',
    category: 'Muffins',
    image: catMuffins,
    aspect: 'aspect-[4/5]',
    caption: 'Soft blueberry and chocolate chip morning bakes.',
  },
]
