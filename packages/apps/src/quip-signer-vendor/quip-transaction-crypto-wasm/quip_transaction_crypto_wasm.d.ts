/* tslint:disable */
/* eslint-disable */

/**
 * Derive the compact 32-byte Quip account id from serialized H4 public bytes.
 */
export function accountIdFromPublic(public_hex: string): string;

/**
 * The JavaScript entry point for [`public_from_seed`]. It owns the seed hex,
 * so the copy that wasm-bindgen makes is wiped when the call returns.
 */
export function publicFromSeed(seed_hex: string): string;

/**
 * The JavaScript entry point for [`seed_from_mnemonic`]. It wipes its copies
 * of the secret URI and of the seed hex before it returns.
 */
export function seedFromMnemonic(secret_uri: string): string;

/**
 * The JavaScript entry point for [`sign_extrinsic_payload_from_seed`]. It owns
 * the seed hex, so the copy that wasm-bindgen makes is wiped when the call
 * returns.
 */
export function signExtrinsicPayloadFromSeed(seed_hex: string, payload_hex: string): string;

/**
 * The JavaScript entry point for [`sign_payload_from_seed`]. It owns the
 * seed hex, so the copy that wasm-bindgen makes is wiped when the call
 * returns.
 */
export function signPayloadFromSeed(seed_hex: string, payload_hex: string): string;

/**
 * Verify a SCALE-encoded `HybridTxSignature` envelope for the given payload
 * and compact account id.
 */
export function verifyEnvelope(payload_hex: string, envelope_hex: string, account_id_hex: string): boolean;

/**
 * Verify an envelope over a SCALE-encoded extrinsic payload with the runtime's rule, and that
 * its public key derives `account_id`.
 */
export function verifyExtrinsicEnvelope(payload_hex: string, envelope_hex: string, account_id_hex: string): boolean;

export type InitInput = RequestInfo | URL | Response | BufferSource | WebAssembly.Module;

export interface InitOutput {
    readonly memory: WebAssembly.Memory;
    readonly accountIdFromPublic: (a: number, b: number) => [number, number, number, number];
    readonly publicFromSeed: (a: number, b: number) => [number, number, number, number];
    readonly seedFromMnemonic: (a: number, b: number) => [number, number, number];
    readonly signExtrinsicPayloadFromSeed: (a: number, b: number, c: number, d: number) => [number, number, number, number];
    readonly signPayloadFromSeed: (a: number, b: number, c: number, d: number) => [number, number, number, number];
    readonly verifyEnvelope: (a: number, b: number, c: number, d: number, e: number, f: number) => [number, number, number];
    readonly verifyExtrinsicEnvelope: (a: number, b: number, c: number, d: number, e: number, f: number) => [number, number, number];
    readonly __wbindgen_externrefs: WebAssembly.Table;
    readonly __wbindgen_malloc: (a: number, b: number) => number;
    readonly __wbindgen_realloc: (a: number, b: number, c: number, d: number) => number;
    readonly __externref_table_dealloc: (a: number) => void;
    readonly __wbindgen_free: (a: number, b: number, c: number) => void;
    readonly __wbindgen_start: () => void;
}

export type SyncInitInput = BufferSource | WebAssembly.Module;

/**
 * Instantiates the given `module`, which can either be bytes or
 * a precompiled `WebAssembly.Module`.
 *
 * @param {{ module: SyncInitInput }} module - Passing `SyncInitInput` directly is deprecated.
 *
 * @returns {InitOutput}
 */
export function initSync(module: { module: SyncInitInput } | SyncInitInput): InitOutput;

/**
 * If `module_or_path` is {RequestInfo} or {URL}, makes a request and
 * for everything else, calls `WebAssembly.instantiate` directly.
 *
 * @param {{ module_or_path: InitInput | Promise<InitInput> }} module_or_path - Passing `InitInput` directly is deprecated.
 *
 * @returns {Promise<InitOutput>}
 */
export default function __wbg_init (module_or_path?: { module_or_path: InitInput | Promise<InitInput> } | InitInput | Promise<InitInput>): Promise<InitOutput>;
