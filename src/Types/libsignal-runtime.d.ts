import 'libsignal'

// Runtime exports present in libsignal 6.0.1 but missing from its declarations.
declare module 'libsignal' {
  export const curve: {
    generateKeyPair(): { pubKey: Uint8Array; privKey: Uint8Array }
    calculateAgreement(publicKey: Uint8Array, privateKey: Uint8Array): Uint8Array
    calculateSignature(privateKey: Uint8Array, data: Uint8Array): Buffer
    verifySignature(publicKey: Uint8Array, data: Uint8Array, signature: Uint8Array): boolean
  }
}
