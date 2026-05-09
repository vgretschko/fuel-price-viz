import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Headline } from "./components/Headline";
import { CycleCompare } from "./components/CycleCompare";
import { TimeSeries } from "./components/TimeSeries";
import { HourlyEffect } from "./components/HourlyEffect";
import { RegionalMap } from "./components/RegionalMap";
import { BrandSize } from "./components/BrandSize";
import { Calculator } from "./components/Calculator";
import { Conclusion } from "./components/Conclusion";

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Headline />
        <CycleCompare />
        <TimeSeries />
        <HourlyEffect />
        <RegionalMap />
        <BrandSize />
        <Calculator />
        <Conclusion />
      </main>
    </>
  );
}
