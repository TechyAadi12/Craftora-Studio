import { CityLandingPage } from "@/components/seo/CityLandingPage";
import { cityPages, createCityMetadata } from "@/config/cities";

export const metadata = createCityMetadata(cityPages[3]);

export default function BalliaPage() {
  return <CityLandingPage city={cityPages[3]} />;
}
