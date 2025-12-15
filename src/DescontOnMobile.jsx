import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

/*
================================================
COMO EDITAR OS PRODUTOS:
- Altere title, price, img e link abaixo
- Use imagens quadradas (1:1) para melhor performance
================================================
*/

export default function DescontOnMobile() {
  const products = [
    {
      id: 1,
      title: "Fone Bluetooth X100",
      price: "R$129,90",
      img: "https://via.placeholder.com/800x800",
      link: "SEU_LINK_DE_AFILIADO"
    },
    {
      id: 2,
      title: "Smartwatch Pulse Pro",
      price: "R$249,90",
      img: "https://via.placeholder.com/800x800",
      link: "SEU_LINK_DE_AFILIADO"
    }
  ];

  return (
    <div className="min-h-screen bg-orange-50 pb-24">
      <header className="sticky top-0 bg-white shadow p-3 flex items-center justify-center font-bold text-lg">
        🔥 DescontOn — Ofertas do Dia
      </header>

      <main className="p-4 flex flex-col gap-6">
        {products.map(p => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow overflow-hidden"
          >
            <img src={p.img} alt={p.title} className="w-full aspect-square object-cover" />
            <div className="p-4 flex flex-col gap-2">
              <h2 className="font-semibold text-lg">{p.title}</h2>
              <span className="text-2xl font-bold text-orange-600">{p.price}</span>
              <a
                href={p.link}
                target="_blank"
                className="mt-2 w-full bg-gradient-to-r from-red-500 to-orange-500 text-white py-3 rounded-xl flex items-center justify-center gap-2 text-lg font-semibold"
              >
                Comprar agora <ExternalLink size={20} />
              </a>
            </div>
          </motion.div>
        ))}
      </main>

      <footer className="fixed bottom-0 w-full bg-white border-t p-3 text-center text-xs">
        Links atualizados diariamente • DescontOn
      </footer>
    </div>
  );
}
