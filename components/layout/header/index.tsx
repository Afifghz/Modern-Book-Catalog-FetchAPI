import TopHeader from "./TopHeader";
import BottomHeader from "./BottomHeader";

export default function Header() {
  return (
    <header className="border-b border-gray-200 fixed z-50 w-full bg-white top-0">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <TopHeader />
        <BottomHeader />
      </div>
    </header>
  );
}
