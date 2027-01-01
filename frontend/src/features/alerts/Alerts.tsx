import { useId, useState } from 'react'
import { AlertTriangle, ArrowUpRight, Info, Layers3 } from 'lucide-react'
import type { Snapshot } from '../../api/contracts'
import { Empty } from '../../components/States'

const titles = {
  growth: 'Crescimento acima do limiar',
  concentration: 'Concentração de despesas',
  top_services: 'Ranking de serviços',
  untagged: 'Recursos sem tag',
}
const categories = {
  growth: 'Variação de consumo',
  concentration: 'Distribuição de custos',
  top_services: 'Panorama do período',
  untagged: 'Organização de recursos',
}
const labels = { info: 'Informativo', warning: 'Atenção', critical: 'Crítico' }
const priorities = [
  { value: '', title: 'Todos os alertas' },
  { value: 'critical', title: 'Críticos' },
  { value: 'warning', title: 'Atenção' },
  { value: 'info', title: 'Informativos' },
]

export function Alerts({
  alerts,
  compact = false,
}: {
  alerts: Snapshot['alerts']
  compact?: boolean
}) {
  const [severity, setSeverity] = useState('')
  const listId = useId()
  const visible = alerts.filter(
    (alert) => !severity || alert.severity === severity,
  )
  return (
    <div>
      {!compact && (
        <div
          className="alert-summary"
          role="group"
          aria-label="Filtrar alertas por prioridade"
        >
          {priorities.map((priority) => (
            <button
              key={priority.value}
              type="button"
              aria-label={'Filtrar alertas: ' + priority.title}
              aria-pressed={severity === priority.value}
              aria-controls={listId}
              onClick={() => setSeverity(priority.value)}
            >
              <span>
                {priority.value && (
                  <i
                    className={'severity-dot ' + priority.value}
                    aria-hidden="true"
                  />
                )}
                {priority.title}
              </span>
              <strong>
                {(priority.value
                  ? alerts.filter((alert) => alert.severity === priority.value)
                      .length
                  : alerts.length
                )
                  .toString()
                  .padStart(2, '0')}
              </strong>
            </button>
          ))}
        </div>
      )}
      <div className={!compact ? 'alerts-layout' : undefined}>
        <section className="panel alerts-panel">
          <div className="panel-heading">
            <div>
              <h2>{compact ? 'Pontos de atenção' : 'Central de alertas'}</h2>
              <p>
                {compact
                  ? 'Os sinais que merecem uma segunda leitura.'
                  : 'Um olhar atento ao comportamento dos seus custos.'}
              </p>
            </div>
            <span className="badge">
              {visible.length.toString().padStart(2, '0')} sinais
            </span>
          </div>
          <div id={listId} aria-live="polite">
            {!visible.length ? (
              <Empty
                title={
                  alerts.length
                    ? 'Nenhum alerta nesta severidade'
                    : 'Nenhum alerta neste período'
                }
              >
                {alerts.length
                  ? 'Escolha outra prioridade para explorar os demais sinais.'
                  : 'Os sinais aparecem quando os dados atendem aos critérios da análise.'}
              </Empty>
            ) : (
              <div className="alert-list">
                {visible.map((alert) => (
                  <article
                    key={alert.id}
                    className={'alert-card ' + alert.severity}
                  >
                    <div className="alert-icon" aria-hidden="true">
                      {alert.type === 'growth' ? (
                        <ArrowUpRight size={19} />
                      ) : alert.type === 'concentration' ? (
                        <Layers3 size={19} />
                      ) : alert.severity === 'info' ? (
                        <Info size={19} />
                      ) : (
                        <AlertTriangle size={19} />
                      )}
                    </div>
                    <div>
                      <span className="alert-category">
                        {categories[alert.type]}
                      </span>
                      <div className="alert-title">
                        <h3>{titles[alert.type]}</h3>
                        <span className={'severity ' + alert.severity}>
                          {labels[alert.severity]}
                        </span>
                      </div>
                      <p>{alert.message}</p>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
          {!compact && (
            <details className="alert-method">
              <summary>Como interpretar estes sinais</summary>
              <p>
                Os alertas seguem critérios de crescimento, concentração e
                organização dos custos. Crescimento por limiar não representa
                detecção estatística de anomalias. Nenhuma alteração de recursos
                é executada automaticamente.
              </p>
            </details>
          )}
        </section>
        {!compact && (
          <aside className="alert-context" aria-label="Guia de prioridades">
            <span className="eyebrow">LEITURA DOS SINAIS</span>
            <h3>
              Prioridade
              <br />
              antes de ação.
            </h3>
            <p>
              Nem todo sinal pede a mesma resposta. Comece pelo impacto e
              investigue o contexto.
            </p>
            <ul className="priority-guide">
              <li>
                <i className="severity-dot critical" aria-hidden="true" />
                <div>
                  <strong>Crítico</strong>
                  <p>Investigue primeiro os sinais de maior prioridade.</p>
                </div>
              </li>
              <li>
                <i className="severity-dot warning" aria-hidden="true" />
                <div>
                  <strong>Atenção</strong>
                  <p>Revise mudanças de consumo e concentração de gastos.</p>
                </div>
              </li>
              <li>
                <i className="severity-dot info" aria-hidden="true" />
                <div>
                  <strong>Informativo</strong>
                  <p>Use como contexto para acompanhar o período.</p>
                </div>
              </li>
            </ul>
            <p className="context-footnote">
              Os sinais refletem o snapshot selecionado, não o estado dos
              recursos em tempo real.
            </p>
          </aside>
        )}
      </div>
    </div>
  )
}
