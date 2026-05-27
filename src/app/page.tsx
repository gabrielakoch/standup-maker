'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  const [ontem, setOntem] = useState('');
  const [hoje, setHoje] = useState('');
  // Agora começa vazio (null), nenhum botão vem selecionado!
  const [temBloqueio, setTemBloqueio] = useState<boolean | null>(null);
  const [bloqueios, setBloqueios] = useState('');
  const [copiado, setCopiado] = useState(false);
  // Estado para mostrar o texto na tela se a cópia automática falhar
  const [textoFinal, setTextoFinal] = useState(''); 

  useEffect(() => {
    const ultimoHoje = localStorage.getItem('standup_ultimo_hoje');
    if (ultimoHoje) {
      setOntem(ultimoHoje);
    }
  }, []);

  const formatarECopiar = async () => {
    localStorage.setItem('standup_ultimo_hoje', hoje);

    const textoBloqueio = (temBloqueio === true && bloqueios.trim()) 
      ? bloqueios 
      : 'Nenhum bloqueio! Seguimos. ✅';

    const textoFormatado = `*Daily Stand-up* 🚀\n\n*Ontem:* ${ontem || 'Nada a declarar.'}\n*Hoje:* ${hoje || 'Focando em novas demandas.'}\n*Bloqueios:* ${textoBloqueio}`;

    // Mostra o texto na tela instantaneamente, aconteça o que acontecer!
    setTextoFinal(textoFormatado);

    try {
      await navigator.clipboard.writeText(textoFormatado);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch (erro) {
      // Se o navegador bloquear, não faz mal, o texto já tá na tela!
      console.log("Cópia bloqueada pelo navegador.");
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#09090b] text-zinc-200 p-4 font-sans">
      <div className="w-full max-w-md bg-[#09090b] p-8 rounded-3xl shadow-2xl border border-zinc-800">
        
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-zinc-100 tracking-tight mb-1">Stand-up Maker</h1>
          <p className="text-sm text-zinc-500">Gere sua daily em segundos, sem retrabalho.</p>
        </div>

        <div className="space-y-5">
          
          {/* Campo Ontem */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">O que eu fiz ontem?</label>
            <textarea 
              value={ontem}
              onChange={(e) => setOntem(e.target.value)}
              className="w-full h-16 p-3 bg-transparent border border-zinc-800 rounded-xl text-sm text-zinc-200 placeholder-zinc-700 focus:outline-none focus:border-zinc-500 transition-colors resize-none"
              placeholder="Descreva suas entregas de ontem..."
            />
          </div>

          {/* Campo Hoje */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider text-zinc-300">O que farei hoje?</label>
            <textarea 
              value={hoje}
              onChange={(e) => setHoje(e.target.value)}
              className="w-full h-16 p-3 bg-transparent border border-zinc-700 rounded-xl text-sm text-zinc-200 placeholder-zinc-700 focus:outline-none focus:border-zinc-400 transition-colors resize-none shadow-sm"
              placeholder="Qual o foco principal de hoje?"
            />
          </div>

          {/* Campo Bloqueios (Sim/Não) */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider block">Algum bloqueio?</label>
            
            <div className="flex gap-2">
              <button 
                onClick={() => setTemBloqueio(false)}
                className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all border ${temBloqueio === false ? 'bg-zinc-800 border-zinc-600 text-white shadow-sm' : 'bg-transparent border-zinc-800 text-zinc-500 hover:border-zinc-600'}`}
              >
                Não
              </button>
              <button 
                onClick={() => setTemBloqueio(true)}
                className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all border ${temBloqueio === true ? 'bg-zinc-800 border-zinc-600 text-white shadow-sm' : 'bg-transparent border-zinc-800 text-zinc-500 hover:border-zinc-600'}`}
              >
                Sim
              </button>
            </div>
            
            {temBloqueio === true && (
              <input 
                type="text"
                value={bloqueios}
                onChange={(e) => setBloqueios(e.target.value)}
                className="w-full p-3 mt-2 bg-[#121214] border border-zinc-700 rounded-xl text-sm text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-zinc-400 transition-all"
                placeholder="Descreva o que está te travando..."
                autoFocus
              />
            )}
          </div>

          {/* Botão Principal */}
          <div className="pt-4">
            <button 
              onClick={formatarECopiar}
              className={`w-full font-bold py-3.5 rounded-xl transition-all text-sm shadow-sm ${
                copiado 
                  ? 'bg-zinc-800 text-zinc-300 border border-zinc-700' 
                  : 'bg-zinc-100 text-zinc-950 hover:bg-white border border-transparent'
              }`}
            >
              {copiado ? '✓ Copiado para o Slack!' : 'Gerar Status'}
            </button>
          </div>

          {/* O Segredo do Sucesso: Aparece na tela de qualquer jeito! */}
          {textoFinal && (
            <div className="mt-4 p-4 bg-[#121214] border border-zinc-800 rounded-xl animate-in fade-in duration-300">
              <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Resultado:</p>
              <pre className="text-sm text-zinc-300 whitespace-pre-wrap font-sans">{textoFinal}</pre>
            </div>
          )}

        </div>
      </div>
    </main>
  );
}