import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { buscar, deletar } from "../../../services/Service"
import type Categoria from "../../../models/Categoria"

function DeletarCategoria() {
    const navigate = useNavigate()

    const [categoria, setCategoria] = useState<Categoria>({} as Categoria)

    const { id } = useParams<{ id: string }>()
    
    async function buscarPorId(id: string) {
        try {
            await buscar(`/categorias/${id}`, setCategoria)
        } catch (error: any) {
            if(error.toString().includes('401')) {
                navigate("/")
            }
        }
    }

    useEffect(() => {
        if(id !== undefined) {
            buscarPorId(id)
        }
    }, [id])

    async function deletarCategoria() {
        try {
            await deletar(`/categorias/${id}`)

            alert('Categoria excluída com sucesso!')

        } catch (error: any) {
            if(error.toString().includes('401')) {
                navigate("/")
            } else {
                alert('Erro ao excluir assunto.')
            }
        }

        retornar()
    }

    function retornar() {
        navigate('/categorias')
    }

    return (
        <div className="container w-1/3 mx-auto text-green-950 p-10">
            <h1 className='text-center text-5xl my-4'>Deletar categoria</h1>
            <p className="text-center text-xl mb-4 p-5">
                Você tem certeza que deseja apagar a categoria {categoria.nome}?
            </p>
            <div className="border-3 flex flex-col overflow-hidden justify-between">
                <header className="py-2 px-6 bg-green-950 text-white font-bold text-2xl">
                Categoria
                </header>
                <p className="p-8 text-2xl h-full">{categoria.descricao}</p>
                <div className="flex">
                    <button className="text-slate-100 bg-red-400 hover:bg-red-600 w-full py-2" onClick={retornar}>Não</button>

                    <button className="w-full text-slate-100 bg-green-700 hover:bg-green-950 flex items-center justify-center" onClick={deletarCategoria}>
                         <span>Sim</span>
                    </button>

                </div>

            </div>

        </div>
    )
}

export default DeletarCategoria