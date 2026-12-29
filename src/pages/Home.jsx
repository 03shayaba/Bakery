import BakeryDiarySection from '../components/home/BakeryDiarySection'
import CategoriesSection from '../components/home/CategoriesSection'
import CustomCakeExperience from '../components/home/CustomCakeExperience'
import FaqSection from '../components/home/FaqSection'
import FavouritesSection from '../components/home/FavouritesSection'
import FinalCtaSection from '../components/home/FinalCtaSection'
import HeroSection from '../components/home/HeroSection'
import MeetBakerSection from '../components/home/MeetBakerSection'
import OccasionsSection from '../components/home/OccasionsSection'
import ReviewsSection from '../components/home/ReviewsSection'
import { useDocumentMeta } from '../hooks/useDocumentMeta'

export default function Home() {
  useDocumentMeta(
    'Handcrafted Eggless Cakes in Mira Road',
    'S.K. Home Bakers by Khushboo Chaurasiya — custom eggless celebration cakes, bento cakes, cupcakes, brownies, cheesecakes, and tiramisu.',
  )

  return (
    <>
      <HeroSection />
      <CategoriesSection />
      <FavouritesSection />
      <CustomCakeExperience />
      <OccasionsSection />
      <MeetBakerSection />
      <BakeryDiarySection />
      <ReviewsSection />
      <FaqSection />
      <FinalCtaSection />
    </>
  )
}
