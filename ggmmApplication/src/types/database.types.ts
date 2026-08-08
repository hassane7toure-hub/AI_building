export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  public: {
    Tables: {
      leads: {
        Row: {
          id: string;
          lead_type: "contact" | "partnership" | "rfq";
          status: string;
          company_name: string | null;
          contact_name: string;
          email: string;
          phone: string | null;
          message: string | null;
          payload: Json;
          source_page: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          lead_type: "contact" | "partnership" | "rfq";
          status?: string;
          company_name?: string | null;
          contact_name: string;
          email: string;
          phone?: string | null;
          message?: string | null;
          payload?: Json;
          source_page?: string | null;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["leads"]["Insert"]>;
      };
      products: {
        Row: {
          id: string;
          sku: string;
          name: string;
          description: string | null;
          category_id: string | null;
          is_public: boolean;
          is_active: boolean;
        };
        Insert: Record<string, unknown>;
        Update: Record<string, unknown>;
      };
      pages: {
        Row: {
          id: string;
          slug: string;
          title: string;
          subtitle: string | null;
          body_md: string | null;
          is_published: boolean;
        };
        Insert: Record<string, unknown>;
        Update: Record<string, unknown>;
      };
      tenders: {
        Row: {
          id: string;
          reference_code: string;
          title: string;
          deadline: string | null;
          status: string;
          document_url: string | null;
          is_published: boolean;
        };
        Insert: Record<string, unknown>;
        Update: Record<string, unknown>;
      };
      partners: {
        Row: {
          id: string;
          name: string;
          tier: string | null;
          is_published: boolean;
        };
        Insert: Record<string, unknown>;
        Update: Record<string, unknown>;
      };
      references_portfolio: {
        Row: {
          id: string;
          title: string;
          client_name: string | null;
          summary: string | null;
          is_published: boolean;
        };
        Insert: Record<string, unknown>;
        Update: Record<string, unknown>;
      };
    };
  };
};
