import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import type Categoria from "../../../models/Categoria";
import { buscar } from "../../../services/Service";
import CardCategoria from "../cardCategoria/CardCategoria";
import { SyncLoader } from "react-spinners";


function ListaCategorias() {
  const navigate = useNavigate();

    const [isLoading, setIsLoading] = useState(false);

  const [categorias, setCategorias] = useState<Categoria[]>([]);

  useEffect(() => {
    buscarCategorias();
  }, [categorias.length]);

  async function buscarCategorias() {
    try {
      setIsLoading(true)

      await buscar("/categorias", setCategorias);
    } catch (error: any) {
      if (error.toString().includes("401")) {
        navigate("/");
      }
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <>

    {isLoading && (
      <div className="flex justify-center w-full my-4">
      <SyncLoader
      color="#461901"
      size={32}
      />
      </div>
    )}

       <div className="container flex flex-col p-10">
          {(!isLoading && categorias.length === 0) && (
            <span className="text-3xl text-center my-8">
              Nenhuma categoria foi encontrada.
            </span>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categorias.map((categoria) => (
              <CardCategoria key={categoria.id} categoria={categoria} />
            ))}
          </div>
        </div>
    </>
  );
}

export default ListaCategorias;
