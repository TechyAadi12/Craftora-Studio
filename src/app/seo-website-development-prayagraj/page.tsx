import { CityLandingPage } from "@/components/seo/CityLandingPage";
import { cityPages, createCityMetadata } from "@/config/cities";

export const metadata = createCityMetadata(cityPages[2]);

export default function PrayagrajPage() {
  return <CityLandingPage city={cityPages[2]} />;
}
