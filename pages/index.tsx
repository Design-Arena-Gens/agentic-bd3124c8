import Head from 'next/head';

type Idea = {
  title: string;
  problem: string;
  solution: string;
  whyNow: string;
  executionNotes: string[];
};

const ideas: Idea[] = [
  {
    title: 'Gasless Recurring Payments via Intent Bundling',
    problem: 'Stable, predictable subscriptions are painful on-chain due to user gas, failed approvals, and chain congestion.',
    solution: 'An intent-based scheduler that sponsors gas, batches approvals and transfers atomically via a bundler, and auto-fails over to L2 mirrors.',
    whyNow: 'ERC-4337/account abstraction + intent relays are production-ready; bundlers exist; L2 reliability is high.',
    executionNotes: [
      'Single EOA or smart account permit once; vault stablecoin in module',
      'Off-chain scheduler posts intents; relayer pays gas and is reimbursed via fee skim',
      'Automatic L2 fallback with canonical bridge receipts if L1 congested',
      'Missed cycle recovery: batch up to N cycles atomically with price cap',
    ],
  },
  {
    title: 'Slippage Insurance as a Per-Trade Micro-Cover',
    problem: 'Traders suffer unpredictable slippage on volatile pairs; current solutions are MEV-unsafe or capital-inefficient.',
    solution: 'On-quote micro-premium buys slippage protection backed by a dynamic vault; pays out if execution deviates beyond tight band.',
    whyNow: 'MEV-aware routers, on-chain oracles, and per-block backrunning data enable precise payout triggers.',
    executionNotes: [
      'Quote includes optional +bps premium; mint an on-chain cover token',
      'Trigger: compare executed price vs. TWAP + signed block MEV data',
      'Market-neutral hedging via perpetuals options for vault risk',
      'Param governance: max cover size, bands, and utilization',
    ],
  },
  {
    title: 'Unified Liquidity Router for RWAs Across Chains',
    problem: 'RWA pools are fragmented; moving dollars across RWA venues is manual and slow.',
    solution: 'Abstraction layer that normalizes whitelist checks and routes deposits to the best net yield after unlock/liquidity penalties.',
    whyNow: 'RWA protocols expose APIs and are cross-chain; bridges matured; institutions want a single on-ramp.',
    executionNotes: [
      'Onboarding once: collect KYC attestations; mint access NFT',
      'Router computes net APY after exit fees and lockups; rebalances weekly',
      'Exit queue smoothing via credit line and MM partners',
      'Proof-of-Reserve and attestation feeds to verify backing',
    ],
  },
  {
    title: 'MEV-Resistant RFQ AMM Hybrid for Sizeable Orders',
    problem: 'Large on-chain orders leak alpha and get sandwiched; AMMs or pure RFQ alone are insufficient.',
    solution: 'Encrypted RFQ to whitelisted makers with on-chain commit-reveal and fallback to private pool AMM if RFQ fails.',
    whyNow: 'Threshold encryption and private mempools are usable; intent systems can route privately.',
    executionNotes: [
      'Commit: hashed quote + bond; Reveal: signed price with timeout',
      'Slashing for non-honest makers; ranked by filled quote reliability',
      'Fallback AMM with virtual reserves to absorb partials',
      'Audit-friendly, deterministic clearing logic',
    ],
  },
  {
    title: 'Credit-on-Chain with Real Banking Data Escrows',
    problem: 'Unsecured credit on-chain lacks reliable underwriting; purely on-chain signals are weak.',
    solution: 'Banking data escrow with user-consented, signed income/expense proofs; line-of-credit adjusts monthly.',
    whyNow: 'Open-banking APIs + on-chain attestations allow privacy-preserving credit scoring primitives.',
    executionNotes: [
      'ZK attestations of income stability, DSCR, and utilization',
      'Programmable credit line with interest that updates by oracle',
      'Auto liquidations based on delinquency triggers with grace windows',
      'Capital from senior/junior tranches; transparent waterfall',
    ],
  },
  {
    title: 'Intent-Settled Cross-Chain Margin Accounts',
    problem: 'Users spread collateral across chains; margin netting and risk are siloed.',
    solution: 'Unified margin view across chains with periodic intent settlements and oracle-signed risk netting.',
    whyNow: 'Reliable x-chain messaging and intent frameworks enable periodic consistent state updates.',
    executionNotes: [
      'Per-market risk limits; emergency deleveraging intents',
      'Collateral hashing with proof-of-custody from each venue',
      'Funding rate arbitrage routes collateral to cheapest market',
      'User chooses risk profile; vault executes netting',
    ],
  },
  {
    title: 'On-Chain Treasury Ladder for DAOs',
    problem: 'DAOs hold idle stables or YOLO into risk; no disciplined ladder.',
    solution: 'Automated T-bill/RWA ladder with rebalancing, cash runway alarms, and policy constraints on drawdowns.',
    whyNow: 'RWA access is normalized; DAOs need predictable runway in a bear or bull.',
    executionNotes: [
      'Policy templates (conservative/moderate/aggressive) with hard guards',
      'Runway calculator; stress tests on rates and bridge downtime',
      'Bridge risk budget and multi-venue diversification',
      'Sudden-spend buffers with instant-liquidity sleeves',
    ],
  },
  {
    title: 'Clearance Auctions for Stuck Governance Proposals',
    problem: 'Contentious DAO votes stall; low participation and indecision cause paralysis.',
    solution: 'Introduce clearance auctions that unlock execution if an opposing bonded majority fails to outbid a decision within a window.',
    whyNow: 'DAOs seek faster execution while preserving credible fairness and safety.',
    executionNotes: [
      'Bonded challenges; slashing for spam or non-execution',
      'Snapshot-based soft vote with on-chain enforcement',
      'Appeal window with fee rebates for valid challenges',
      'Pluggable into existing Governor frameworks',
    ],
  },
  {
    title: 'Protections for Long-Tail Token Liquidity',
    problem: 'Small-cap tokens get exploited by oracle gaps and flash liquidity.',
    solution: 'Oracle-aware AMM curves with per-block liquidity caps and adaptive fees tied to volatility.',
    whyNow: 'Volatility-adaptive mechanisms and oracle libraries are mature.',
    executionNotes: [
      'TWAP anchoring; price impact caps per block',
      'Fee ramp-up on volatility spikes; decay on calm',
      'Liquidity mining rewards weighted by time-locked LP positions',
      'Emergency circuit-breakers with transparent conditions',
    ],
  },
];

export default function Home() {
  return (
    <>
      <Head>
        <title>Executable DeFi Ideas</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Concrete DeFi ideas that solve real user pain points." />
      </Head>
      <main className="container">
        <header className="hero">
          <h1>Executable DeFi Ideas</h1>
          <p>High-signal, no fluff. Focused on real adoption and feasibility.</p>
        </header>
        <section className="grid">
          {ideas.map((idea) => (
            <article key={idea.title} className="card">
              <h2>{idea.title}</h2>
              <div className="row"><strong>Problem</strong><p>{idea.problem}</p></div>
              <div className="row"><strong>Solution</strong><p>{idea.solution}</p></div>
              <div className="row"><strong>Why now</strong><p>{idea.whyNow}</p></div>
              <div className="row">
                <strong>Execution notes</strong>
                <ul>
                  {idea.executionNotes.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </section>
        <footer className="footer">Built for clarity and action.</footer>
      </main>
    </>
  );
}
