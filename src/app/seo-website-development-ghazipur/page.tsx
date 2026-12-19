import { CityLandingPage } from "@/components/seo/CityLandingPage";
import { cityPages, createCityMetadata } from "@/config/cities";

export const metadata = createCityMetadata(cityPages[4]);

export default function GhazipurPage() {
  return <CityLandingPage city={cityPages[4]} />;
}
