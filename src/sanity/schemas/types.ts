/**
 * Standalone Sanity CMS Schema Interfaces
 * Typed cleanly without requiring runtime Sanity Studio packages inside the Next.js marketing build.
 */

export interface SanityValidationRule {
  required: () => SanityValidationRule;
  max: (length: number) => SanityValidationRule;
  min: (length: number) => SanityValidationRule;
}

export interface SanityFieldDefinition {
  name: string;
  title: string;
  type: string;
  description?: string;
  initialValue?: unknown;
  options?: Record<string, unknown>;
  of?: Array<Record<string, unknown>>;
  fields?: SanityFieldDefinition[];
  validation?: (rule: SanityValidationRule) => SanityValidationRule;
}

export interface SanitySchemaDefinition {
  name: string;
  title: string;
  type: 'document' | 'object';
  fields: SanityFieldDefinition[];
  preview?: {
    select: Record<string, string>;
    prepare?: (selection: Record<string, unknown>) => { title?: string; subtitle?: string };
  };
}
