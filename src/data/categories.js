import heroVintageCake from '../assets/images/hero-vintage-cake.jpg'
import heroChocolateCake from '../assets/images/hero-chocolate-cake.jpg'
import heroBentoCupcakes from '../assets/images/hero-bento-cupcakes.jpg'
import catCupcakes from '../assets/images/cat-cupcakes.jpg'
import catBrownies from '../assets/images/cat-brownies.jpg'
import catBento from '../assets/images/cat-bento.jpg'
import catChocolates from '../assets/images/cat-chocolates.jpg'
import catMuffins from '../assets/images/cat-muffins.jpg'
import catRedVelvet from '../assets/images/cat-red-velvet.jpg'

export const CATEGORIES = [
  {
    id: 'cakes',
    name: 'Eggless Cakes',
    shortName: 'Cakes',
    slug: 'Celebration Cakes',
    image: heroVintageCake,
    description: 'Handcrafted eggless birthday, anniversary & celebration cakes made to order.',
  },
  {
    id: 'mini-cakes',
    name: 'Mini Cakes',
    shortName: 'Mini Cakes',
    slug: 'Mini Cakes',
    image: catBento,
    description: 'Petite, gift-ready eggless mini cakes perfect for intimate surprises.',
  },
  {
    id: 'cupcakes',
    name: 'Cupcakes',
    shortName: 'Cupcakes',
    slug: 'Cupcakes',
    image: catCupcakes,
    description: 'Tender eggless sponges topped with delicate buttercream swirls.',
  },
  {
    id: 'brownies',
    name: 'Brownies',
    shortName: 'Brownies',
    slug: 'Brownies',
    image: catBrownies,
    description: 'Dense, glossy, crinkle-top chocolate slabs in boutique gift boxes.',
  },
  {
    id: 'muffins',
    name: 'Muffins',
    shortName: 'Muffins',
    slug: 'Muffins',
    image: catMuffins,
    description: 'Warm bakery-style eggless muffins baked fresh in small batches.',
  },
  {
    id: 'chocolates',
    name: 'Chocolates',
    shortName: 'Chocolates',
    slug: 'Chocolates',
    image: catChocolates,
    description: 'Handcrafted truffles & bonbons wrapped with ribbon for gifting.',
  },
]

export const MEGA_MENU_CATEGORIES = [
  { label: 'Eggless Cakes', query: 'Celebration Cakes', image: heroVintageCake },
  { label: 'Mini Cakes', query: 'Mini Cakes', image: catBento },
  { label: 'Cupcakes', query: 'Cupcakes', image: catCupcakes },
  { label: 'Brownies', query: 'Brownies', image: catBrownies },
  { label: 'Muffins', query: 'Muffins', image: catMuffins },
  { label: 'Chocolates', query: 'Chocolates', image: catChocolates },
  { label: 'All Products', query: 'All', image: catRedVelvet },
]

export const HERO_FEATURE_IMAGES = {
  vintage: heroVintageCake,
  chocolate: heroChocolateCake,
  bentoCupcakes: heroBentoCupcakes,
  redVelvet: catRedVelvet,
}
