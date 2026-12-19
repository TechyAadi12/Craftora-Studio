import { CityLandingPage } from "@/components/seo/CityLandingPage";
import { cityPages, createCityMetadata } from "@/config/cities";

export const metadata = createCityMetadata(cityPages[1]);

export default function GorakhpurPage() {
  return <CityLandingPage city={cityPages[1]} />;
}
