import { ArrowDown, ArrowRight, ChevronRight } from 'lucide-react'
import type { Project } from '../../data/projects'

/** Data-driven architecture diagram: layers left→right (top→bottom on mobile) + a delivery pipeline. */
export default function ArchitectureDiagram({ architecture, name }: { architecture: Project['architecture']; name: string }) {
  const { layers, pipeline } = architecture
  return (
    <figure className="rounded-xl border border-line bg-ink-950/60 p-4 sm:p-5" aria-label={`Architecture diagram of ${name}`}>
      <div className="grid-bg -m-4 rounded-xl p-4 sm:-m-5 sm:p-5">
        <div className="flex flex-col items-stretch gap-2 lg:flex-row lg:items-stretch">
          {layers.map((layer, i) => (
            <div key={layer.title} className="flex flex-col items-center gap-2 lg:flex-1 lg:flex-row">
              <div className="w-full flex-1 rounded-lg border border-line-strong bg-ink-850/90 p-3">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-accent">{layer.title}</p>
                <ul className="mt-2 space-y-1.5">
                  {layer.nodes.map((n) => (
                    <li key={n} className="rounded-md border border-line bg-white/[0.02] px-2 py-1 text-[12.5px] leading-snug text-slate-300">
                      {n}
                    </li>
                  ))}
                </ul>
              </div>
              {i < layers.length - 1 && (
                <span className="text-subtle" aria-hidden>
                  <ArrowDown size={14} className="lg:hidden" />
                  <ArrowRight size={14} className="hidden lg:block" />
                </span>
              )}
            </div>
          ))}
        </div>

        {pipeline && pipeline.length > 0 && (
          <div className="mt-4 border-t border-dashed border-line pt-4">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-subtle">Delivery flow</p>
            <ol className="mt-2.5 flex flex-wrap items-center gap-y-2">
              {pipeline.map((stepName, i) => (
                <li key={stepName} className="flex items-center">
                  <span className="rounded-md border border-accent/25 bg-accent/[0.07] px-2 py-0.5 font-mono text-[11.5px] text-sky-200">{stepName}</span>
                  {i < pipeline.length - 1 && <ChevronRight size={14} className="mx-0.5 text-subtle" aria-hidden />}
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
      <figcaption className="sr-only">{architecture.summary}</figcaption>
    </figure>
  )
}
