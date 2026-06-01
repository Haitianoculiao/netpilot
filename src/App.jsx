import { supabase } from "./lib/supabase";
import { useEffect, useState } from "react";

export default function App() {
useEffect(() => {
  async function cargarTickets() {

    const { data, error } = await supabase
      .from("tickets")
      .select("*")
      .order("id", { ascending: false });

    if (error) {
      console.log(error);
      return;
    }

    setTickets(data);
  }

  cargarTickets();
}, []);
  const [tickets, setTickets] = useState([]);
    

  const [cliente, setCliente] = useState("");
  const [problema, setProblema] = useState("");

  async function agregarTicket() {

    if (!cliente || !problema) {
      alert("Completa todos los campos");
      return;
    }

    const { data, error } = await supabase
  .from("tickets")
  .insert([
    {
      cliente,
      problema,
      estado: "Pendiente",
    },
  ])
  .select();

if (error) {
  console.log(error);
  alert("Error guardando ticket");
  return;
}

setTickets([data[0], ...tickets]);

setCliente("");
setProblema("");
  }

  async function cambiarEstado(id) {

    const nuevosTickets = tickets.map((ticket) => {

      if (ticket.id === id) {

        let nuevoEstado = "Pendiente";

        if (ticket.estado === "Pendiente") {
          nuevoEstado = "En ruta";
        }

        else if (ticket.estado === "En ruta") {
          nuevoEstado = "Resuelto";
        }

        else if (ticket.estado === "Resuelto") {
          nuevoEstado = "Pendiente";
        }

        return {
          ...ticket,
          estado: nuevoEstado,
        };
      }

      return ticket;
    });
const ticketActualizado = nuevosTickets.find(
  (ticket) => ticket.id === id
);

await supabase
  .from("tickets")
  .update({
    estado: ticketActualizado.estado,
  })
  .eq("id", id);
    setTickets(nuevosTickets);
  }

  function colorEstado(estado) {

    if (estado === "Pendiente") {
      return "bg-red-500";
    }

    if (estado === "En ruta") {
      return "bg-yellow-500";
    }

    return "bg-green-600";
  }

  return (
    <div className="min-h-screen bg-gray-100 flex">

      {/* Sidebar */}
      <aside className="w-64 bg-black text-white p-5">

        <h1 className="text-3xl font-bold mb-10">
          NetPilot
        </h1>

        <nav className="space-y-4">

          <button className="block hover:text-cyan-400">
            Dashboard
          </button>

          <button className="block hover:text-cyan-400">
            Clientes
          </button>

          <button className="block hover:text-cyan-400">
            Tickets
          </button>

          <button className="block hover:text-cyan-400">
            Equipos
          </button>

        </nav>

      </aside>

      {/* Contenido */}
      <main className="flex-1 p-8">

        <h2 className="text-4xl font-bold mb-6">
          Tickets de soporte
        </h2>

        {/* Formulario */}
        <div className="bg-white p-6 rounded-2xl shadow mb-6">

          <div className="grid gap-4">

            <input
              type="text"
              placeholder="Nombre cliente"
              value={cliente}
              onChange={(e) => setCliente(e.target.value)}
              className="border p-3 rounded-xl"
            />

            <input
              type="text"
              placeholder="Problema reportado"
              value={problema}
              onChange={(e) => setProblema(e.target.value)}
              className="border p-3 rounded-xl"
            />

            <button
              onClick={agregarTicket}
              className="bg-cyan-500 hover:bg-cyan-600 text-white p-3 rounded-xl"
            >
              Agregar ticket
            </button>

          </div>

        </div>

        {/* Lista tickets */}
        <div className="grid gap-4">

          {tickets.map((ticket) => (

            <div
              key={ticket.id}
              className="bg-white rounded-2xl shadow p-6"
            >

              <div className="flex justify-between items-center">

                <div>

                  <h3 className="text-2xl font-bold">
                    {ticket.cliente}
                  </h3>

                  <p className="text-gray-600 mt-2">
                    {ticket.problema}
                  </p>

                </div>

                <div className="flex items-center gap-3">

                  <span
                    className={`${colorEstado(ticket.estado)} text-white px-4 py-2 rounded-xl`}
                  >
                    {ticket.estado}
                  </span>

                  <button
                    onClick={() => cambiarEstado(ticket.id)}
                    className="bg-black text-white px-4 py-2 rounded-xl hover:bg-gray-800"
                  >
                    Cambiar
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </main>

    </div>
  );
}