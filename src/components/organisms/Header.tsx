import Input from "@/components/atoms/Input";

interface HeaderProps {
  search: string;
  onSearchChange: (value: string) => void;
  onOpenModal: () => void;
}

const Header: React.FC<HeaderProps> = ({ search, onSearchChange, onOpenModal }) => {
  return (
    <header className="bg-gradient-to-r from-green-500 to-green-700 p-4 shadow-lg flex flex-col sm:flex-row justify-between items-center gap-4">
      <h1 className="text-3xl font-bold text-white tracking-wide">Clasificados</h1>
      <div className="flex gap-2">
        <Input
          type="text"
          placeholder="Buscar..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="bg-white focus:ring-2 focus:ring-green-300"
        />
        <button
          onClick={onOpenModal}
          className="px-5 py-2 rounded-lg bg-white text-green-700 font-semibold shadow hover:bg-green-50 transition-all duration-200"
        >
         + Publicar
        </button>
      </div>
    </header>
  );
};

export default Header;
