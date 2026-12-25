export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.2"
  }
  public: {
    Tables: {
      academy_applications: {
        Row: {
          accepted_at: string | null
          accepted_cents: number | null
          accepted_price_type: string | null
          alumni_verified: boolean
          created_at: string
          currency: string
          email: string
          id: string
          name: string
          notification_status: string
          program_id: string
          quote_type: string
          quoted_at: string
          quoted_cents: number
          reviewed_by: string | null
          status: string
          submission_key: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          accepted_cents?: number | null
          accepted_price_type?: string | null
          alumni_verified?: boolean
          created_at?: string
          currency?: string
          email: string
          id?: string
          name: string
          notification_status?: string
          program_id: string
          quote_type: string
          quoted_at?: string
          quoted_cents: number
          reviewed_by?: string | null
          status?: string
          submission_key: string
        }
        Update: {
          accepted_at?: string | null
          accepted_cents?: number | null
          accepted_price_type?: string | null
          alumni_verified?: boolean
          created_at?: string
          currency?: string
          email?: string
          id?: string
          name?: string
          notification_status?: string
          program_id?: string
          quote_type?: string
          quoted_at?: string
          quoted_cents?: number
          reviewed_by?: string | null
          status?: string
          submission_key?: string
        }
        Relationships: [
          {
            foreignKeyName: "academy_applications_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "academy_programs"
            referencedColumns: ["id"]
          },
        ]
      }
      academy_early_bird_allocations: {
        Row: {
          allocated_at: string
          application_id: string
          id: string
          program_id: string
          slot_number: number
        }
        ComputedFields: never
        Insert: {
          allocated_at?: string
          application_id: string
          id?: string
          program_id: string
          slot_number: number
        }
        Update: {
          allocated_at?: string
          application_id?: string
          id?: string
          program_id?: string
          slot_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "academy_early_bird_allocations_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: true
            referencedRelation: "academy_applications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "academy_early_bird_allocations_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "academy_programs"
            referencedColumns: ["id"]
          },
        ]
      }
      academy_programs: {
        Row: {
          alumni_cents: number | null
          application_open: boolean
          early_bird_capacity: number
          early_bird_cents: number | null
          holiday_cents: number | null
          holiday_ends_at: string | null
          id: string
          standard_cents: number
        }
        ComputedFields: never
        Insert: {
          alumni_cents?: number | null
          application_open?: boolean
          early_bird_capacity?: number
          early_bird_cents?: number | null
          holiday_cents?: number | null
          holiday_ends_at?: string | null
          id: string
          standard_cents: number
        }
        Update: {
          alumni_cents?: number | null
          application_open?: boolean
          early_bird_capacity?: number
          early_bird_cents?: number | null
          holiday_cents?: number | null
          holiday_ends_at?: string | null
          id?: string
          standard_cents?: number
        }
        Relationships: []
      }
      academy_submission_limits: {
        Row: {
          attempts: number
          bucket_key: string
          window_started_at: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          bucket_key: string
          window_started_at?: string
        }
        Update: {
          attempts?: number
          bucket_key?: string
          window_started_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      academy_price: {
        Args: { p_alumni?: boolean; p_program_id: string }
        Returns: Json
      }
      academy_public_prices: { Args: Record<PropertyKey, never>; Returns: Json }
      academy_review: {
        Args: { p_action: string; p_alumni?: boolean; p_application_id: string }
        Returns: Json
      }
      academy_submit: {
        Args: {
          p_bucket: string
          p_email: string
          p_expected_cents: number
          p_name: string
          p_program_id: string
          p_submission_key: string
        }
        Returns: Json
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin"],
    },
  },
} as const
