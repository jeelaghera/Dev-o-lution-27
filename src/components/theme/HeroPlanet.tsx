import { PlanetTrail } from "./PlanetTrail";
import { Stamp } from "./Stamp";

/**
 * Hero artwork shared by every page: the planet with the static badge pinned to its corner.
 * Hidden on phones; `contents` keeps the wrapper out of the grid there while PlanetTrail's
 * fixed scroll-progress bar still renders.
 */
export function HeroPlanet() {
  return (
    <div className="relative mx-auto w-48 max-sm:contents sm:w-64 lg:w-full lg:max-w-sm">
      <PlanetTrail />
      <Stamp />
    </div>
  );
}
