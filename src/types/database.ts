export type Database = {
  public: {
    Tables: {
      leads: {
        Row: {
          id: string;
          organization_id: string;
          name: string;
          email: string;
          status: 'new' | 'contacted' | 'qualified' | 'lost' | 'won';
          notes: string | null;
          created_by: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          organization_id: string;
          name: string;
          email: string;
          status?: 'new' | 'contacted' | 'qualified' | 'lost' | 'won';
          notes?: string | null;
          created_by: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          organization_id?: string;
          name?: string;
          email?: string;
          status?: 'new' | 'contacted' | 'qualified' | 'lost' | 'won';
          notes?: string | null;
          created_by?: string;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: { [_ in never]: never };
    Functions: {
      leads_stats: {
        Args: Record<string, never>;
        Returns: { status: string; total: number }[];
      };
    };
    Enums: { [_ in never]: never };
    CompositeTypes: { [_ in never]: never };
  };
};
