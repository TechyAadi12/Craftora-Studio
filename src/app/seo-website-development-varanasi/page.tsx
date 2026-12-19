import { CityLandingPage } from "@/components/seo/CityLandingPage";
import { cityPages, createCityMetadata } from "@/config/cities";

export const metadata = createCityMetadata(cityPages[0]);

export default function VaranasiPage() {
  return <CityLandingPage city={cityPages[0]} />;
}
