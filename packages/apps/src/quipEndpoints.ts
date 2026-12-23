// Copyright 2017-2026 @polkadot/apps authors & contributors
// SPDX-License-Identifier: Apache-2.0

// Quip: the bootnodes the portal uses when the visitor has not picked one, in
// the order they are tried. All three serve the same chain. When a connection
// closes, the portal moves on to the next entry and wraps around at the end.
//
// The URLs must match the providers in apps-config's endpoints/quip.ts exactly:
// the Quip branding is found by comparing the strings.
export const QUIP_URLS: string[] = [
  'wss://bootnode-3.aglais.quip.network:20049/rpc',
  'wss://bootnode-2.aglais.quip.network:20049/rpc',
  'wss://bootnode-1.aglais.quip.network:20049/rpc'
];

// The default is pinned here rather than left to the build-time WS_URL or to
// upstream's "first entry in the list" fallback, neither of which yields
// bootnode-3: with WS_URL baked the check in initSettings.ts short-circuits
// before the fallback is reached, and the fallback itself resolves to bootnode-1
// because expandEndpoint sorts providers alphabetically by display name.
export const QUIP_DEFAULT_URL = QUIP_URLS[0];

/**
 * The list to rotate through, or undefined when the visitor picked an endpoint
 * and the portal has to stay on it.
 *
 * Every page load saves the endpoint in use (see initSettings.ts), so a saved
 * default says nothing about what the visitor wants and still gets the list.
 * Anything else that was saved is a real choice, and so is a ?rpc= link, which
 * is also how the network menu switches.
 */
export function getFailoverUrls (apiUrl: string, isFromLink: boolean): string[] | undefined {
  return !isFromLink && apiUrl === QUIP_DEFAULT_URL
    ? QUIP_URLS
    : undefined;
}
