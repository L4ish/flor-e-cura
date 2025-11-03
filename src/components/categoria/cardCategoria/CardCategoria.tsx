import { Link } from "react-router-dom";
import type Categoria from "../../../models/Categoria";

interface CardCategoriaProps {
  categoria: Categoria;
}

function CardCategoria({ categoria }: CardCategoriaProps) {
  return (
    <div className="border-3 border-green-950 flex flex-col overflow-hidden justify-between">
      <header className="py-2 px-6 bg-green-950 text-white font-bold text-2xl">
        Categoria
      </header>
      <h2 className="text-2xl bg-amber-100 font-semibold p-2">{categoria.nome}</h2>
      <p className="p-8 text-2xl h-full">{categoria.descricao}</p>

      <div className="flex">
        <Link
          to={`/editarcategoria/${categoria.id}`}
          className="w-full text-slate-100 bg-emerald-700 hover:bg-green-950 flex items-center justify-center py-2"
        >
          <button>Editar</button>
        </Link>

        <Link
          to={`/deletarcategoria/${categoria.id}`}
          className="text-slate-100 bg-red-400 hover:bg-red-700 w-full flex items-center justify-center"
        >
          <button>Deletar</button>
        </Link>
      </div>
    </div>
  );
}
export default CardCategoria;
