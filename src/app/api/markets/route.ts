import { NextResponse } from "next/server";

/** Public Binance 24h tickers — no API key. Proxied server-side to avoid CORS. */
const BINANCE = "https://data-api.binance.vision/api/v3/ticker/24hr";

const CRYPTO_SYMBOLS = [
  "BTCUSDT",
  "ETHUSDT",
  "SOLUSDT",
  "BNBUSDT",
  "XRPUSDT",
  "ADAUSDT",
  "DOGEUSDT",
  "LINKUSDT",
] as const;

const META: Record<
  string,
  { symbol: string; name: string; mark: string; markClass: string }
> = {
  BTCUSDT: {
    symbol: "BTC",
    name: "Bitcoin",
    mark: "₿",
    markClass: "bg-[#f7931a] text-white",
  },
  ETHUSDT: {
    symbol: "ETH",
    name: "Ethereum",
    mark: "Ξ",
    markClass: "bg-[#627eea] text-white",
  },
  SOLUSDT: {
    symbol: "SOL",
    name: "Solana",
    mark: "◎",
    markClass: "bg-black text-white",
  },
  BNBUSDT: {
    symbol: "BNB",
    name: "BNB",
    mark: "B",
    markClass: "bg-[#f3ba2f] text-black",
  },
  XRPUSDT: {
    symbol: "XRP",
    name: "XRP",
    mark: "X",
    markClass: "bg-[#23292f] text-white",
  },
  ADAUSDT: {
    symbol: "ADA",
    name: "Cardano",
    mark: "A",
    markClass: "bg-[#0033ad] text-white",
  },
  DOGEUSDT: {
    symbol: "DOGE",
    name: "Dogecoin",
    mark: "Ð",
    markClass: "bg-[#c2a633] text-black",
  },
  LINKUSDT: {
    symbol: "LINK",
    name: "Chainlink",
    mark: "⬡",
    markClass: "bg-[#2a5ada] text-white",
  },
};

type BinanceTicker = {
  symbol: string;
  lastPrice: string;
  priceChangePercent: string;
};

function formatUsd(n: number) {
  if (n >= 1000) {
    return `$${n.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  }
  if (n >= 1) {
    return `$${n.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 4,
    })}`;
  }
  return `$${n.toLocaleString("en-US", {
    minimumFractionDigits: 4,
    maximumFractionDigits: 6,
  })}`;
}

export async function GET() {
  try {
    const symbols = encodeURIComponent(JSON.stringify([...CRYPTO_SYMBOLS]));
    const res = await fetch(`${BINANCE}?symbols=${symbols}`, {
      next: { revalidate: 30 },
      headers: { Accept: "application/json" },
    });

    if (!res.ok) {
      throw new Error(`Binance ${res.status}`);
    }

    const tickers = (await res.json()) as BinanceTicker[];

    const crypto = tickers
      .map((t) => {
        const meta = META[t.symbol];
        if (!meta) return null;
        const price = Number(t.lastPrice);
        const change = Number(t.priceChangePercent);
        const up = change >= 0;
        return {
          symbol: meta.symbol,
          name: meta.name,
          price: formatUsd(price),
          change: `${up ? "+" : ""}${change.toFixed(2)}%`,
          up,
          mark: meta.mark,
          markClass: meta.markClass,
          kind: "crypto" as const,
        };
      })
      .filter(Boolean);

    // Stablecoins — peg display (Binance doesn’t list USDT/USDT)
    const stables = [
      {
        symbol: "USDT",
        name: "Tether",
        price: "$1.00",
        change: "+0.01%",
        up: true,
        mark: "₮",
        markClass: "bg-[#26a17b] text-white",
        kind: "stable" as const,
      },
      {
        symbol: "USDC",
        name: "USD Coin",
        price: "$1.00",
        change: "0.00%",
        up: true,
        mark: "$",
        markClass: "bg-[#2775ca] text-white",
        kind: "stable" as const,
      },
    ];

    // Fiat FX vs USD via Frankfurter (ECB) — free, no key
    let fiat: Array<{
      symbol: string;
      name: string;
      price: string;
      change: string;
      up: boolean;
      mark: string;
      markClass: string;
      kind: "fiat";
    }> = [];

    try {
      // Frankfurter (ECB) covers major FX; NGN/GHS often unavailable there
      const fxRes = await fetch(
        "https://api.frankfurter.app/latest?from=USD&to=EUR,GBP",
        { next: { revalidate: 3600 } },
      );
      if (fxRes.ok) {
        const fx = (await fxRes.json()) as {
          rates: Record<string, number>;
        };
        const map: Record<
          string,
          { name: string; mark: string; markClass: string; prefix: string }
        > = {
          EUR: {
            name: "Euro",
            mark: "€",
            markClass: "bg-[#003399] text-white",
            prefix: "€",
          },
          GBP: {
            name: "Pound",
            mark: "£",
            markClass: "bg-[#c8102e] text-white",
            prefix: "£",
          },
        };
        fiat = [
          {
            symbol: "USD",
            name: "US Dollar",
            price: "$1.00",
            change: "—",
            up: true,
            mark: "$",
            markClass: "bg-[#1a472a] text-white",
            kind: "fiat",
          },
          ...Object.entries(fx.rates).map(([code, rate]) => {
            const m = map[code];
            return {
              symbol: code,
              name: m?.name ?? code,
              price: `${m?.prefix ?? ""}${rate.toLocaleString("en-US", {
                maximumFractionDigits: 4,
              })}/$`,
              change: "—",
              up: true,
              mark: m?.mark ?? code[0],
              markClass: m?.markClass ?? "bg-black text-white",
              kind: "fiat" as const,
            };
          }),
        ];
      }
    } catch {
      // fiat optional
    }

    return NextResponse.json(
      {
        updatedAt: new Date().toISOString(),
        crypto,
        stables,
        fiat,
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=30, stale-while-revalidate=60",
        },
      },
    );
  } catch (err) {
    return NextResponse.json(
      {
        error: err instanceof Error ? err.message : "Failed to load markets",
      },
      { status: 502 },
    );
  }
}
