import { Link } from "react-router-dom";

interface NavBarItemProps {
  name: string;
  url: string;
  onClick?: () => void;
}

export default function NavBarItem({ name, url, onClick }: NavBarItemProps) {
  return (
    <Link 
      to={url} 
      onClick={onClick}
      className="text-white/70 hover:text-white hover:bg-white/10 px-4 py-3 md:py-2 rounded-lg transition-all duration-300 font-medium text-sm text-center"
    >
      {name}
    </Link>
  );
}