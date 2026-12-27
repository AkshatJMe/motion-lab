import { Composition } from "remotion";
import { MyComposition } from "./compositions/Composition";
import { AkshatIntro } from "./AkshatIntro";
import { CountryTreemap } from "./compositions/CountryTreemap";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="CountryTreemap"
        component={CountryTreemap}
        durationInFrames={1800}
        fps={30}
        width={3840}
        height={2160}
      />
      <Composition
        id="AkshatIntro"
        component={AkshatIntro}
        durationInFrames={150}
        fps={30}
        width={3840}
        height={2160}
      />
      <MyComposition />
    </>
  );
};
