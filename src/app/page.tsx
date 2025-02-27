import About from "@/components/about";
import Download from "@/components/download";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar/Navbar"; 
import Ranking from "@/components/Ranking";
import ServerInfo from "@/components/ServerInfo/ServerInfo";


export default function Home() {

  return (
    <div>
      <Navbar />
      <Hero />
      <Ranking />
      <ServerInfo />
      <About />
      <Download />
    </div>
  );
}
