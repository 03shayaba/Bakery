import heroVintageCake from '../assets/images/hero-vintage-cake.jpg'
import heroChocolateCake from '../assets/images/hero-chocolate-cake.jpg'
import heroBentoCupcakes from '../assets/images/hero-bento-cupcakes.jpg'
import catCupcakes from '../assets/images/cat-cupcakes.jpg'
import catBrownies from '../assets/images/cat-brownies.jpg'
import catBento from '../assets/images/cat-bento.jpg'
import catChocolates from '../assets/images/cat-chocolates.jpg'
import catRedVelvet from '../assets/images/cat-red-velvet.jpg'

export const OCCASIONS = [
  {
    id: 'birthday',
    name: 'Birthday',
    tagline: 'Vintage piping & playful colours',
    image: heroVintageCake,
    span: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 'anniversary',
    name: 'Anniversary',
    tagline: 'Romantic florals & rich ganache',
    image: catRedVelvet,
    span: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'wedding',
    name: 'Wedding',
    tagline: 'Tiered elegance, made to order',
    image: heroChocolateCake,
    span: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'baby-shower',
    name: 'Baby Shower',
    tagline: 'Soft pastel bento & cupcakes',
    image: heroBentoCupcakes,
    span: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'valentines',
    name: "Valentine's Day",
    tagline: 'Heart cakes & velvet boxes',
    image: catChocolates,
    span: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'friendship',
    name: 'Friendship Day',
    tagline: 'Sweet boxes made for sharing',
    image: catCupcakes,
    span: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'just-because',
    name: 'Just Because',
    tagline: 'Everyday cravings & bento treats',
    image: catBento,
    span: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'corporate',
    name: 'Corporate Gifting',
    tagline: 'Ribboned brownie & truffle hampers',
    image: catBrownies,
    span: 'md:col-span-2 md:row-span-1',
  },
]
