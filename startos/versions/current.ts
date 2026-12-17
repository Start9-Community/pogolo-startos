import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.8.0:1',
  releaseNotes: {
    en_US:
      'The "Connect your miners" card hides the StartOS bridge address and clarifies that a worker name is optional when using a Bitcoin address.',
    es_ES:
      'La tarjeta «Connect your miners» oculta la dirección del puente interno de StartOS y aclara que el nombre del minero es opcional si se usa una dirección de Bitcoin.',
    de_DE:
      'Die Karte „Connect your miners“ blendet die interne Bridge-Adresse von StartOS aus und stellt klar, dass bei einer Bitcoin-Adresse kein Worker-Name erforderlich ist.',
    pl_PL:
      'Karta „Connect your miners” ukrywa adres wewnętrznego mostu StartOS i wyjaśnia, że przy podaniu adresu Bitcoin nazwa koparki jest opcjonalna.',
    fr_FR:
      "La carte « Connect your miners » masque l'adresse du pont interne de StartOS et précise que le nom du mineur est facultatif avec une adresse Bitcoin.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
