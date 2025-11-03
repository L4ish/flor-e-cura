import { Link } from "react-router-dom";

function Navbar() {
  return (
    <>
      <div className="w-full flex justify-center py-4 bg-green-950 text-white">
        <div className="container flex justify-between text-xl mx-8 font-turret font-bold">
          <Link to="/home" className=" text-2xl hover:text-3xl">
            Farmácia - Flor & Cura
          </Link>
          <div>
            <Link to="/categorias" className="hover:bg-emerald-700 p-1.5">
              Listar Categorias
            </Link>
            <Link to="/cadastrarcategoria" className="hover:bg-emerald-700 p-1.5 ml-3">
              {" "}
              Cadastrar Categorias
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default Navbar;
