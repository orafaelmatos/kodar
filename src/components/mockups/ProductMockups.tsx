/**
 * Interfaces ilustrativas dos quatro pilares de soluções. Todas em HTML e CSS, com as cores da
 * marca; estilos em src/styles/mockups.css (`.mock-*`), que pausam com o controle de movimento.
 * Nomes e números são exemplos: a seção exibe a legenda "Interfaces ilustrativas".
 */
import type { CSSProperties } from "react";
import {
  Bell,
  Bot,
  CircleCheck,
  Database,
  FileText,
  MessageCircle,
  MousePointer2,
  ShoppingCart,
  Sparkles,
} from "lucide-react";

function BrowserBar({ url }: { url: string }) {
  return (
    <div className="mock-bar">
      <span className="bg-coral" />
      <span className="bg-ink-muted/50" />
      <span className="bg-menta" />
      <p className="font-mono">{url}</p>
    </div>
  );
}

/* ---------- Gestão e eficiência: sistema com quatro telas ---------- */

const crmColumns = [
  { title: "Novo", cards: ["Pedido 1042", "Pedido 1043"] },
  { title: "Separação", cards: ["Pedido 1039", "Pedido 1040"] },
  { title: "Entregue", cards: ["Pedido 1036"] },
];

const stock = [
  ["Produto A", "128 un.", "Em estoque"],
  ["Produto B", "12 un.", "Repor"],
  ["Produto C", "64 un.", "Em estoque"],
  ["Produto D", "0 un.", "Pedido feito"],
];

const documents = [
  ["Contrato de serviço", "Aprovado"],
  ["Nota fiscal 3341", "Arquivado"],
  ["Laudo técnico", "Em revisão"],
  ["Proposta comercial", "Aprovado"],
];

const indicators = [38, 52, 46, 64, 58, 76, 70, 88];

export function SystemMock() {
  const tabs = ["Pedidos", "Estoque", "Documentos", "Indicadores"];
  return (
    <div className="mock-stage mock-system-stage" aria-hidden="true">
      <div className="mock-window mock-system">
        <BrowserBar url="gestao.suaempresa.com.br" />
        <div className="mock-system-body">
          <nav className="mock-system-nav">
            <span className="mock-system-logo bg-menta" />
            {tabs.map((tab, index) => (
              <p key={tab} style={{ "--tab": index } as CSSProperties}>
                {tab}
              </p>
            ))}
            <span className="mock-system-indicator" />
          </nav>
          <div className="mock-system-views">
            <section className="mock-view" style={{ "--tab": 0 } as CSSProperties}>
              <header>
                <p className="font-display">Pedidos da semana</p>
                <span className="mock-chip label">Fluxo</span>
              </header>
              <div className="mock-kanban">
                {crmColumns.map((column, columnIndex) => (
                  <div key={column.title}>
                    <small className="font-mono">{column.title}</small>
                    {column.cards.map((card) => (
                      <span key={card} className={columnIndex === 2 ? "is-won" : undefined}>
                        {card}
                        <i className="mock-line w-1/2" />
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </section>
            <section className="mock-view" style={{ "--tab": 1 } as CSSProperties}>
              <header>
                <p className="font-display">Estoque</p>
                <span className="mock-chip label">ERP</span>
              </header>
              <div className="mock-table">
                {stock.map(([name, amount, status]) => (
                  <div key={name}>
                    <span>{name}</span>
                    <span className="font-mono">{amount}</span>
                    <span className={status === "Repor" ? "is-alert" : "is-ok"}>{status}</span>
                  </div>
                ))}
              </div>
            </section>
            <section className="mock-view" style={{ "--tab": 2 } as CSSProperties}>
              <header>
                <p className="font-display">Documentos</p>
                <span className="mock-chip label">Gestão documental</span>
              </header>
              <div className="mock-table mock-docs">
                {documents.map(([name, status]) => (
                  <div key={name}>
                    <span>
                      <FileText />
                      {name}
                    </span>
                    <span className={status === "Em revisão" ? "is-alert" : "is-ok"}>{status}</span>
                  </div>
                ))}
              </div>
            </section>
            <section className="mock-view" style={{ "--tab": 3 } as CSSProperties}>
              <header>
                <p className="font-display">Indicadores</p>
                <span className="mock-chip label">Dashboard</span>
              </header>
              <div className="mock-bars">
                {indicators.map((value, index) => (
                  <span key={index} style={{ "--value": `${value}%`, "--bar": index } as CSSProperties} />
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Vendas e crescimento: loja online + pedido chegando ---------- */

const catalog = [
  { name: "Kit inicial", price: "R$ 189" },
  { name: "Plano mensal", price: "R$ 79" },
  { name: "Acessório", price: "R$ 45" },
];

export function SalesMock() {
  return (
    <div className="mock-stage show-sales" aria-hidden="true">
      <div className="mock-window sl-window">
        <BrowserBar url="loja.suaempresa.com.br" />
        <div className="sl-body">
          <div className="sl-nav">
            <span className="sl-logo">
              <i />
              Sua Marca
            </span>
            <span>Produtos</span>
            <span>Sobre</span>
            <span>Atendimento</span>
            <span className="sl-nav-cta">
              <ShoppingCart />2
            </span>
          </div>
          <div className="sl-hero">
            <div className="sl-copy">
              <span className="mock-chip">Compre online</span>
              <p className="sl-title font-display">Do clique ao pedido, sem atrito.</p>
              <p className="sl-text">Catálogo, pagamento e atendimento no mesmo lugar.</p>
              <div className="sl-actions">
                <span className="mock-cta">
                  <span className="mock-cta-pulse" />
                  Comprar agora
                </span>
                <span className="sl-ghost">Falar com vendas</span>
              </div>
            </div>
            <div className="sl-art">
              <span className="sl-ring" />
              <span className="sl-ring sl-ring-2" />
              <span className="sl-orb" />
            </div>
          </div>
          <div className="sl-catalog">
            {catalog.map((item) => (
              <span key={item.name}>
                <i />
                <b>{item.name}</b>
                <small className="font-mono">{item.price}</small>
              </span>
            ))}
          </div>
        </div>
        <MousePointer2 className="mock-cursor" />
      </div>
      <div className="sl-phone">
        <span className="sl-phone-notch" />
        <small className="label">Funil</small>
        {["Contato", "Proposta", "Fechado"].map((stage, index) => (
          <span key={stage} className="sl-phone-stage" style={{ "--s": index } as CSSProperties}>
            {stage}
            <i />
          </span>
        ))}
        <span className="sl-phone-cta">Ver clientes</span>
      </div>
      <div className="mock-toast">
        <span className="mock-toast-icon">&lt;</span>
        <div>
          <p>Novo pedido recebido</p>
          <small>agora · loja online</small>
        </div>
      </div>
    </div>
  );
}

/* ---------- Produtos digitais: aplicativo + plataforma ---------- */

const appSteps = [
  { title: "Solicitação recebida", done: true },
  { title: "Em andamento", done: true },
  { title: "Aprovação", done: false },
  { title: "Concluído", done: false },
];

export function AppMock() {
  return (
    <div className="mock-stage show-app" aria-hidden="true">
      <div className="mock-window ap-window">
        <BrowserBar url="app.seuproduto.com.br" />
        <div className="ap-body">
          <div className="ap-side">
            <span className="mock-system-logo bg-menta" />
            <i className="is-active" />
            <i />
            <i />
            <i />
          </div>
          <div className="ap-main">
            <div className="ap-head">
              <p className="font-display">Painel da plataforma</p>
              <span className="mock-chip label">SaaS</span>
            </div>
            <div className="ap-kpis">
              {[
                ["Contas ativas", "1.284"],
                ["Novas no mês", "+96"],
                ["Tickets abertos", "7"],
              ].map(([label, value]) => (
                <span key={label}>
                  <small>{label}</small>
                  <b className="font-display">{value}</b>
                </span>
              ))}
            </div>
            <svg className="ap-chart" viewBox="0 0 200 60" preserveAspectRatio="none">
              <path d="M0 52 C 20 48, 32 40, 50 42 S 80 30, 100 30 S 140 14, 160 18 S 190 6, 200 4" />
              <path d="M0 52 C 20 48, 32 40, 50 42 S 80 30, 100 30 S 140 14, 160 18 S 190 6, 200 4 V60 H0Z" />
            </svg>
          </div>
        </div>
      </div>
      <div className="ap-phone">
        <span className="sl-phone-notch" />
        <p className="ap-phone-title font-display">Meu pedido</p>
        <small className="font-mono">#2048</small>
        <ol className="ap-steps">
          {appSteps.map((step, index) => (
            <li
              key={step.title}
              className={step.done ? "is-done" : undefined}
              style={{ "--s": index } as CSSProperties}
            >
              <CircleCheck />
              {step.title}
            </li>
          ))}
        </ol>
        <span className="sl-phone-cta">Enviar documento</span>
      </div>
      <div className="mock-toast ap-toast">
        <span className="mock-toast-icon">
          <Bell />
        </span>
        <div>
          <p>Etapa atualizada</p>
          <small>o cliente recebeu o aviso</small>
        </div>
      </div>
    </div>
  );
}

/* ---------- Automação e inteligência: fluxo entre sistemas ---------- */

const flowNodes = [
  { icon: MessageCircle, title: "Mensagem", text: "WhatsApp" },
  { icon: Sparkles, title: "IA classifica", text: "pedido · dúvida" },
  { icon: Database, title: "Sistema", text: "via API" },
  { icon: CircleCheck, title: "Tarefa criada", text: "equipe avisada" },
];

export function FlowMock() {
  return (
    <div className="mock-stage show-flow" aria-hidden="true">
      <div className="fl-board">
        <div className="fl-head">
          <span className="font-display">Automação: novo pedido de atendimento</span>
          <span className="mock-chip label">Ativa</span>
        </div>
        <ol className="fl-nodes">
          {flowNodes.map(({ icon: Icon, title, text }, index) => (
            <li key={title} style={{ "--n": index } as CSSProperties}>
              <span className="fl-icon">
                <Icon />
              </span>
              <b>{title}</b>
              <small className="font-mono">{text}</small>
            </li>
          ))}
        </ol>
        <div className="fl-log font-mono">
          {[
            ["09:41", "mensagem recebida"],
            ["09:41", "classificada como pedido"],
            ["09:41", "pedido 1044 criado no sistema"],
          ].map(([time, text], index) => (
            <p key={text} style={{ "--l": index } as CSSProperties}>
              <span>{time}</span>
              {text}
            </p>
          ))}
        </div>
      </div>
      <div className="fl-assistant">
        <span className="mock-toast-icon">
          <Bot />
        </span>
        <div>
          <p>Resposta sugerida pela IA</p>
          <small>&ldquo;Seu pedido foi registrado. Prazo de separação: hoje.&rdquo;</small>
        </div>
      </div>
    </div>
  );
}
