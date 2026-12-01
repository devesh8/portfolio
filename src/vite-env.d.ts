/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** URL that receives contact form submissions as a JSON POST. See src/lib/contact.ts */
  readonly VITE_CONTACT_ENDPOINT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
