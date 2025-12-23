export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type TableRowShape = Record<string, unknown>;

export type Database = {
  public: {
    Tables: Record<string, { Row?: TableRowShape; Insert?: TableRowShape; Update?: TableRowShape }>;
    Views: Record<string, unknown>;
    Functions: Record<string, unknown>;
    Enums: Record<string, unknown>;
    CompositeTypes: Record<string, unknown>;
  };
};

export type Constants = {
  public: {
    Enums: Record<string, unknown>;
  };
};

export const Constants: Constants = { public: { Enums: {} } };
