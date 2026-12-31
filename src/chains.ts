/**
 * Static fallback table for the eight supported chains, pinned from
 * https://safe-config.safe.global/api/v1/chains/ (Arc re-checked 2026-09-15,
 * Ink added 2026-12-31).
 *
 * This is ONLY for the non-iframe read-only preview. Inside the Safe iframe,
 * `sdk.safe.getChainInfo().nativeCurrency` is the source of truth — the running
 * Safe instance always wins over a table baked in at build time.
 */
export interface ChainInfo {
  chainId: string
  shortName: string
  nativeSymbol: string
  nativeDecimals: number
}

export const CHAINS: Record<string, ChainInfo> = {
  '1': { chainId: '1', shortName: 'eth', nativeSymbol: 'ETH', nativeDecimals: 18 },
  '100': { chainId: '100', shortName: 'gno', nativeSymbol: 'XDAI', nativeDecimals: 18 },
  '42161': { chainId: '42161', shortName: 'arb1', nativeSymbol: 'AETH', nativeDecimals: 18 },
  '8453': { chainId: '8453', shortName: 'base', nativeSymbol: 'ETH', nativeDecimals: 18 },
  '56': { chainId: '56', shortName: 'bnb', nativeSymbol: 'BNB', nativeDecimals: 18 },
  '4663': { chainId: '4663', shortName: 'robinhood', nativeSymbol: 'ETH', nativeDecimals: 18 },
  // Arc's native gas token is USDC; Safe's config reports it with 18 decimals,
  // not the 6 of the USDC ERC-20 most chains carry.
  '5042': { chainId: '5042', shortName: 'arc', nativeSymbol: 'USDC', nativeDecimals: 18 },
  '57073': { chainId: '57073', shortName: 'ink', nativeSymbol: 'ETH', nativeDecimals: 18 },
}

export function getChainInfo(chainId: string): ChainInfo | undefined {
  // CHAINS is a plain object, so a lookup key like "__proto__" or "constructor"
  // would otherwise resolve to an inherited Object.prototype value instead of
  // undefined. hasOwn restricts the lookup to CHAINS's own declared entries.
  return Object.hasOwn(CHAINS, chainId) ? CHAINS[chainId] : undefined
}
