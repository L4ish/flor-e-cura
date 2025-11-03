import ListaCategorias from "../../components/categoria/listaCategorias/ListaCategorias"

function Home() {
    return (
        <>
            <div className="bg-lime-50 flex justify-center pt-5 pb-5 font-turret">
                <div className="container grid grid-cols-2 text-green-950">
                    <div className="flex flex-col gap-4 items-center justify-center py-4">
                        <h2 className="text-7xl font-bold">
                            Flor & Cura
                        </h2>

                        <p className="text-2xl">
                            Da natureza para seu corpo
                        </p>
                    </div>

                    <div className="flex justify-center p-10">
                        <img
                            src="https://i.imgur.com/4A2mBli.jpeg"
                            alt="Imagem Página Home"
                            className="w-7/1 rounded-full"
                        />
                    </div>
                </div>
            </div>
            <ListaCategorias />
        </>
    )
}

export default Home