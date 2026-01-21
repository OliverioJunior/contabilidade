import { FileUpload } from "@/components/ui/file-upload";

export default function Home() {
  return (
    <main className="bg-background relative flex min-h-screen flex-col items-center justify-center overflow-hidden p-6 md:p-24">
      {/* Ambient background effects */}
      <div className="pointer-events-none absolute top-0 left-0 z-0 h-full w-full overflow-hidden">
        <div className="bg-primary/5 absolute top-[-10%] left-[-10%] h-[40%] w-[40%] rounded-full blur-[120px]" />
        <div className="absolute right-[-10%] bottom-[-10%] h-[40%] w-[40%] rounded-full bg-blue-500/5 blur-[120px]" />
      </div>

      <div className="animate-in fade-in zoom-in-95 z-10 w-full max-w-2xl duration-700 ease-out">
        <div className="mb-12 flex flex-col items-center space-y-4 text-center">
          <h1 className="from-foreground to-muted-foreground bg-gradient-to-br bg-clip-text pb-1 text-4xl font-extrabold tracking-tight text-transparent md:text-6xl">
            Upload de Arquivos
          </h1>
          <p className="text-muted-foreground mx-auto max-w-md text-lg leading-relaxed">
            Selecione ou arraste seus relatórios de erro e arquivos XML para
            processamento automático.
          </p>
        </div>

        <div className="bg-card/30 rounded-3xl border border-white/5 p-8 shadow-2xl ring-1 ring-white/10 backdrop-blur-xl md:p-12">
          <FileUpload
            description="Relatório de erros + XMLs"
            accept=".xml,.txt,.log,.csv"
          />
        </div>

        <div className="mt-8 text-center">
          <p className="text-muted-foreground/60 text-xs font-medium tracking-widest uppercase">
            Sistema de Contabilidade &bull; v1.0
          </p>
        </div>
      </div>
    </main>
  );
}
