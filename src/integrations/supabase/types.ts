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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      accounts_documents: {
        Row: {
          amount: number | null
          consignment_ref: string | null
          created_at: string
          currency: string | null
          customer: string | null
          document_date: string | null
          document_type: string
          file_name: string
          file_size: string | null
          file_url: string
          id: string
          notes: string | null
          party_name: string | null
          reference_no: string | null
          source: string
          updated_at: string
          uploaded_by: string | null
          voucher_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          consignment_ref?: string | null
          created_at?: string
          currency?: string | null
          customer?: string | null
          document_date?: string | null
          document_type?: string
          file_name: string
          file_size?: string | null
          file_url: string
          id?: string
          notes?: string | null
          party_name?: string | null
          reference_no?: string | null
          source: string
          updated_at?: string
          uploaded_by?: string | null
          voucher_id?: string | null
        }
        Update: {
          amount?: number | null
          consignment_ref?: string | null
          created_at?: string
          currency?: string | null
          customer?: string | null
          document_date?: string | null
          document_type?: string
          file_name?: string
          file_size?: string | null
          file_url?: string
          id?: string
          notes?: string | null
          party_name?: string | null
          reference_no?: string | null
          source?: string
          updated_at?: string
          uploaded_by?: string | null
          voucher_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "accounts_documents_voucher_id_fkey"
            columns: ["voucher_id"]
            isOneToOne: false
            referencedRelation: "vouchers"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_chat_messages: {
        Row: {
          content: NonNullable<Json>
          conversation_id: string
          created_at: string
          id: string
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: NonNullable<Json>
          conversation_id: string
          created_at?: string
          id?: string
          role: string
          user_id: string
        }
        Update: {
          content?: NonNullable<Json>
          conversation_id?: string
          created_at?: string
          id?: string
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_chat_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "ai_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_conversations: {
        Row: {
          created_at: string
          id: string
          module: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          module?: string
          title?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          module?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      ai_interactions: {
        Row: {
          created_at: string
          department: string
          id: string
          model: string | null
          module: string
          prompt: string
          response: string | null
          tokens_used: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          department: string
          id?: string
          model?: string | null
          module: string
          prompt: string
          response?: string | null
          tokens_used?: number | null
          user_id: string
        }
        Update: {
          created_at?: string
          department?: string
          id?: string
          model?: string | null
          module?: string
          prompt?: string
          response?: string | null
          tokens_used?: number | null
          user_id?: string
        }
        Relationships: []
      }
      audit_logs: {
        Row: {
          action: string
          created_at: string
          details: Json | null
          id: string
          ip_address: string | null
          resource_id: string | null
          resource_type: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          details?: Json | null
          id?: string
          ip_address?: string | null
          resource_id?: string | null
          resource_type?: string | null
          user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          details?: Json | null
          id?: string
          ip_address?: string | null
          resource_id?: string | null
          resource_type?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      bank_alerts: {
        Row: {
          alert_type: string
          amount: number | null
          bank_connection_id: string
          created_at: string
          currency: string | null
          id: string
          is_dismissed: boolean
          is_read: boolean
          message: string
          priority: string
          read_at: string | null
          read_by: string | null
          title: string
          transaction_id: string | null
        }
        ComputedFields: never
        Insert: {
          alert_type: string
          amount?: number | null
          bank_connection_id: string
          created_at?: string
          currency?: string | null
          id?: string
          is_dismissed?: boolean
          is_read?: boolean
          message: string
          priority?: string
          read_at?: string | null
          read_by?: string | null
          title: string
          transaction_id?: string | null
        }
        Update: {
          alert_type?: string
          amount?: number | null
          bank_connection_id?: string
          created_at?: string
          currency?: string | null
          id?: string
          is_dismissed?: boolean
          is_read?: boolean
          message?: string
          priority?: string
          read_at?: string | null
          read_by?: string | null
          title?: string
          transaction_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "bank_alerts_bank_connection_id_fkey"
            columns: ["bank_connection_id"]
            isOneToOne: false
            referencedRelation: "bank_connections"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bank_alerts_transaction_id_fkey"
            columns: ["transaction_id"]
            isOneToOne: false
            referencedRelation: "bank_transactions"
            referencedColumns: ["id"]
          },
        ]
      }
      bank_connections: {
        Row: {
          account_name: string
          account_number: string
          account_type: string
          api_endpoint: string | null
          available_balance: number | null
          balance: number | null
          bank_display_name: string
          bank_name: string
          created_at: string
          currency: string
          error_message: string | null
          id: string
          is_active: boolean
          last_sync_at: string | null
          sync_status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          account_name: string
          account_number: string
          account_type?: string
          api_endpoint?: string | null
          available_balance?: number | null
          balance?: number | null
          bank_display_name: string
          bank_name: string
          created_at?: string
          currency?: string
          error_message?: string | null
          id?: string
          is_active?: boolean
          last_sync_at?: string | null
          sync_status?: string
          updated_at?: string
        }
        Update: {
          account_name?: string
          account_number?: string
          account_type?: string
          api_endpoint?: string | null
          available_balance?: number | null
          balance?: number | null
          bank_display_name?: string
          bank_name?: string
          created_at?: string
          currency?: string
          error_message?: string | null
          id?: string
          is_active?: boolean
          last_sync_at?: string | null
          sync_status?: string
          updated_at?: string
        }
        Relationships: []
      }
      bank_reconciliations: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          bank_closing_balance: number
          bank_connection_id: string
          bank_opening_balance: number
          book_closing_balance: number
          book_opening_balance: number
          completed_at: string | null
          completed_by: string | null
          created_at: string
          discrepancy_amount: number
          id: string
          matched_count: number
          notes: string | null
          period_end: string
          period_start: string
          status: string
          total_credits: number
          total_debits: number
          unmatched_count: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          bank_closing_balance?: number
          bank_connection_id: string
          bank_opening_balance?: number
          book_closing_balance?: number
          book_opening_balance?: number
          completed_at?: string | null
          completed_by?: string | null
          created_at?: string
          discrepancy_amount?: number
          id?: string
          matched_count?: number
          notes?: string | null
          period_end: string
          period_start: string
          status?: string
          total_credits?: number
          total_debits?: number
          unmatched_count?: number
          updated_at?: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          bank_closing_balance?: number
          bank_connection_id?: string
          bank_opening_balance?: number
          book_closing_balance?: number
          book_opening_balance?: number
          completed_at?: string | null
          completed_by?: string | null
          created_at?: string
          discrepancy_amount?: number
          id?: string
          matched_count?: number
          notes?: string | null
          period_end?: string
          period_start?: string
          status?: string
          total_credits?: number
          total_debits?: number
          unmatched_count?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "bank_reconciliations_bank_connection_id_fkey"
            columns: ["bank_connection_id"]
            isOneToOne: false
            referencedRelation: "bank_connections"
            referencedColumns: ["id"]
          },
        ]
      }
      bank_transactions: {
        Row: {
          amount: number
          balance_after: number | null
          bank_connection_id: string
          counterparty_account: string | null
          counterparty_name: string | null
          created_at: string
          currency: string
          description: string | null
          id: string
          is_reconciled: boolean
          match_confidence: number | null
          match_status: string
          matched_invoice_id: string | null
          matched_receivable_id: string | null
          notes: string | null
          raw_data: Json | null
          reconciled_at: string | null
          reconciled_by: string | null
          transaction_date: string
          transaction_ref: string
          transaction_type: string
          value_date: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          balance_after?: number | null
          bank_connection_id: string
          counterparty_account?: string | null
          counterparty_name?: string | null
          created_at?: string
          currency?: string
          description?: string | null
          id?: string
          is_reconciled?: boolean
          match_confidence?: number | null
          match_status?: string
          matched_invoice_id?: string | null
          matched_receivable_id?: string | null
          notes?: string | null
          raw_data?: Json | null
          reconciled_at?: string | null
          reconciled_by?: string | null
          transaction_date: string
          transaction_ref: string
          transaction_type: string
          value_date?: string | null
        }
        Update: {
          amount?: number
          balance_after?: number | null
          bank_connection_id?: string
          counterparty_account?: string | null
          counterparty_name?: string | null
          created_at?: string
          currency?: string
          description?: string | null
          id?: string
          is_reconciled?: boolean
          match_confidence?: number | null
          match_status?: string
          matched_invoice_id?: string | null
          matched_receivable_id?: string | null
          notes?: string | null
          raw_data?: Json | null
          reconciled_at?: string | null
          reconciled_by?: string | null
          transaction_date?: string
          transaction_ref?: string
          transaction_type?: string
          value_date?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "bank_transactions_bank_connection_id_fkey"
            columns: ["bank_connection_id"]
            isOneToOne: false
            referencedRelation: "bank_connections"
            referencedColumns: ["id"]
          },
        ]
      }
      cargo_receipts: {
        Row: {
          condition: string | null
          consignment_id: string | null
          consolidation_id: string
          created_at: string
          damage_notes: string | null
          id: string
          packages_declared: number | null
          packages_received: number | null
          receipt_number: string
          received_by: string
          received_date: string
          shipper_id: string
          tally_sheet_ref: string | null
          verified: boolean | null
          verified_by: string | null
          verified_date: string | null
          warehouse_location: string | null
          weight_declared: number | null
          weight_received: number | null
        }
        ComputedFields: never
        Insert: {
          condition?: string | null
          consignment_id?: string | null
          consolidation_id: string
          created_at?: string
          damage_notes?: string | null
          id?: string
          packages_declared?: number | null
          packages_received?: number | null
          receipt_number: string
          received_by: string
          received_date: string
          shipper_id: string
          tally_sheet_ref?: string | null
          verified?: boolean | null
          verified_by?: string | null
          verified_date?: string | null
          warehouse_location?: string | null
          weight_declared?: number | null
          weight_received?: number | null
        }
        Update: {
          condition?: string | null
          consignment_id?: string | null
          consolidation_id?: string
          created_at?: string
          damage_notes?: string | null
          id?: string
          packages_declared?: number | null
          packages_received?: number | null
          receipt_number?: string
          received_by?: string
          received_date?: string
          shipper_id?: string
          tally_sheet_ref?: string | null
          verified?: boolean | null
          verified_by?: string | null
          verified_date?: string | null
          warehouse_location?: string | null
          weight_declared?: number | null
          weight_received?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "cargo_receipts_consolidation_id_fkey"
            columns: ["consolidation_id"]
            isOneToOne: false
            referencedRelation: "consolidations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cargo_receipts_shipper_id_fkey"
            columns: ["shipper_id"]
            isOneToOne: false
            referencedRelation: "consolidation_shippers"
            referencedColumns: ["id"]
          },
        ]
      }
      chart_of_accounts: {
        Row: {
          code: string
          created_at: string
          currency: string
          description: string | null
          id: string
          is_active: boolean
          name: string
          parent_id: string | null
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          currency?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name: string
          parent_id?: string | null
          type: string
          updated_at?: string
        }
        Update: {
          code?: string
          created_at?: string
          currency?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name?: string
          parent_id?: string | null
          type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "chart_of_accounts_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "chart_of_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_messages: {
        Row: {
          channel: string
          consolidation_ref: string | null
          created_at: string
          edited_at: string | null
          file_name: string | null
          file_url: string | null
          id: string
          is_edited: boolean
          message: string
          message_type: string
          sender_department: string | null
          sender_id: string
          sender_name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          channel?: string
          consolidation_ref?: string | null
          created_at?: string
          edited_at?: string | null
          file_name?: string | null
          file_url?: string | null
          id?: string
          is_edited?: boolean
          message: string
          message_type?: string
          sender_department?: string | null
          sender_id: string
          sender_name: string
          updated_at?: string
        }
        Update: {
          channel?: string
          consolidation_ref?: string | null
          created_at?: string
          edited_at?: string | null
          file_name?: string | null
          file_url?: string | null
          id?: string
          is_edited?: boolean
          message?: string
          message_type?: string
          sender_department?: string | null
          sender_id?: string
          sender_name?: string
          updated_at?: string
        }
        Relationships: []
      }
      client_documents: {
        Row: {
          created_at: string
          customer_id: string
          document_name: string
          document_type: string
          file_size: string | null
          file_url: string | null
          id: string
          notes: string | null
          shipment_id: string | null
          status: string
          updated_at: string
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_id: string
          document_name: string
          document_type: string
          file_size?: string | null
          file_url?: string | null
          id?: string
          notes?: string | null
          shipment_id?: string | null
          status?: string
          updated_at?: string
          uploaded_by?: string | null
        }
        Update: {
          created_at?: string
          customer_id?: string
          document_name?: string
          document_type?: string
          file_size?: string | null
          file_url?: string | null
          id?: string
          notes?: string | null
          shipment_id?: string | null
          status?: string
          updated_at?: string
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "client_documents_shipment_id_fkey"
            columns: ["shipment_id"]
            isOneToOne: false
            referencedRelation: "client_shipments"
            referencedColumns: ["id"]
          },
        ]
      }
      client_invoices: {
        Row: {
          amount: number
          created_at: string
          created_by: string | null
          currency: string
          customer_id: string
          description: string | null
          due_date: string
          id: string
          invoice_number: string
          paid_amount: number | null
          paid_date: string | null
          shipment_id: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          created_by?: string | null
          currency?: string
          customer_id: string
          description?: string | null
          due_date: string
          id?: string
          invoice_number: string
          paid_amount?: number | null
          paid_date?: string | null
          shipment_id?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          amount?: number
          created_at?: string
          created_by?: string | null
          currency?: string
          customer_id?: string
          description?: string | null
          due_date?: string
          id?: string
          invoice_number?: string
          paid_amount?: number | null
          paid_date?: string | null
          shipment_id?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_invoices_shipment_id_fkey"
            columns: ["shipment_id"]
            isOneToOne: false
            referencedRelation: "client_shipments"
            referencedColumns: ["id"]
          },
        ]
      }
      client_messages: {
        Row: {
          created_at: string
          customer_id: string
          id: string
          is_read: boolean
          message: string
          sender_id: string
          sender_type: string
          subject: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_id: string
          id?: string
          is_read?: boolean
          message: string
          sender_id: string
          sender_type: string
          subject?: string | null
        }
        Update: {
          created_at?: string
          customer_id?: string
          id?: string
          is_read?: boolean
          message?: string
          sender_id?: string
          sender_type?: string
          subject?: string | null
        }
        Relationships: []
      }
      client_payments: {
        Row: {
          amount: number
          created_at: string
          created_by: string | null
          currency: string
          customer_id: string
          id: string
          invoice_id: string | null
          method: string
          notes: string | null
          paid_date: string
          reference: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          created_by?: string | null
          currency?: string
          customer_id: string
          id?: string
          invoice_id?: string | null
          method?: string
          notes?: string | null
          paid_date?: string
          reference?: string | null
          updated_at?: string
        }
        Update: {
          amount?: number
          created_at?: string
          created_by?: string | null
          currency?: string
          customer_id?: string
          id?: string
          invoice_id?: string | null
          method?: string
          notes?: string | null
          paid_date?: string
          reference?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_payments_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "client_invoices"
            referencedColumns: ["id"]
          },
        ]
      }
      client_profiles: {
        Row: {
          company_name: string
          contact_name: string
          created_at: string
          customer_id: string
          email: string
          id: string
          is_active: boolean
          last_login_at: string | null
          phone: string | null
          tin_number: string | null
          updated_at: string
          user_id: string
          warehouse_destinations: string[]
        }
        ComputedFields: never
        Insert: {
          company_name: string
          contact_name: string
          created_at?: string
          customer_id: string
          email: string
          id?: string
          is_active?: boolean
          last_login_at?: string | null
          phone?: string | null
          tin_number?: string | null
          updated_at?: string
          user_id: string
          warehouse_destinations?: string[]
        }
        Update: {
          company_name?: string
          contact_name?: string
          created_at?: string
          customer_id?: string
          email?: string
          id?: string
          is_active?: boolean
          last_login_at?: string | null
          phone?: string | null
          tin_number?: string | null
          updated_at?: string
          user_id?: string
          warehouse_destinations?: string[]
        }
        Relationships: []
      }
      client_shipments: {
        Row: {
          ata: string | null
          bl_number: string
          cargo_description: string | null
          consignment_id: string | null
          container_number: string | null
          created_at: string
          created_by: string | null
          customer_id: string
          destination: string
          eta: string | null
          id: string
          notes: string | null
          origin: string
          status: string
          tracking_link: string | null
          updated_at: string
          vessel_name: string | null
          voyage_number: string | null
          weight_kg: number | null
        }
        ComputedFields: never
        Insert: {
          ata?: string | null
          bl_number: string
          cargo_description?: string | null
          consignment_id?: string | null
          container_number?: string | null
          created_at?: string
          created_by?: string | null
          customer_id: string
          destination: string
          eta?: string | null
          id?: string
          notes?: string | null
          origin: string
          status?: string
          tracking_link?: string | null
          updated_at?: string
          vessel_name?: string | null
          voyage_number?: string | null
          weight_kg?: number | null
        }
        Update: {
          ata?: string | null
          bl_number?: string
          cargo_description?: string | null
          consignment_id?: string | null
          container_number?: string | null
          created_at?: string
          created_by?: string | null
          customer_id?: string
          destination?: string
          eta?: string | null
          id?: string
          notes?: string | null
          origin?: string
          status?: string
          tracking_link?: string | null
          updated_at?: string
          vessel_name?: string | null
          voyage_number?: string | null
          weight_kg?: number | null
        }
        Relationships: []
      }
      completed_consignments: {
        Row: {
          awb_number: string | null
          bl_number: string | null
          clearance_date: string | null
          client_id: string | null
          client_name: string
          completed_at: string
          completed_by: string | null
          consignment_ref: string
          container_numbers: string[] | null
          created_at: string
          declaration_number: string | null
          delivery_date: string | null
          financial_summary: Json | null
          id: string
          is_locked: boolean
          notes: string | null
          officer_in_charge: string
          officer_user_id: string | null
          shipment_type: string
          status: string
          terminal: string | null
          total_expenses: number | null
          total_revenue: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          awb_number?: string | null
          bl_number?: string | null
          clearance_date?: string | null
          client_id?: string | null
          client_name: string
          completed_at?: string
          completed_by?: string | null
          consignment_ref: string
          container_numbers?: string[] | null
          created_at?: string
          declaration_number?: string | null
          delivery_date?: string | null
          financial_summary?: Json | null
          id?: string
          is_locked?: boolean
          notes?: string | null
          officer_in_charge: string
          officer_user_id?: string | null
          shipment_type: string
          status?: string
          terminal?: string | null
          total_expenses?: number | null
          total_revenue?: number | null
          updated_at?: string
        }
        Update: {
          awb_number?: string | null
          bl_number?: string | null
          clearance_date?: string | null
          client_id?: string | null
          client_name?: string
          completed_at?: string
          completed_by?: string | null
          consignment_ref?: string
          container_numbers?: string[] | null
          created_at?: string
          declaration_number?: string | null
          delivery_date?: string | null
          financial_summary?: Json | null
          id?: string
          is_locked?: boolean
          notes?: string | null
          officer_in_charge?: string
          officer_user_id?: string | null
          shipment_type?: string
          status?: string
          terminal?: string | null
          total_expenses?: number | null
          total_revenue?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "completed_consignments_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      consignment_audit_logs: {
        Row: {
          action: string
          action_details: Json | null
          consignment_id: string
          created_at: string
          document_id: string | null
          id: string
          ip_address: string | null
          performed_by: string
          performed_by_name: string
        }
        ComputedFields: never
        Insert: {
          action: string
          action_details?: Json | null
          consignment_id: string
          created_at?: string
          document_id?: string | null
          id?: string
          ip_address?: string | null
          performed_by: string
          performed_by_name: string
        }
        Update: {
          action?: string
          action_details?: Json | null
          consignment_id?: string
          created_at?: string
          document_id?: string | null
          id?: string
          ip_address?: string | null
          performed_by?: string
          performed_by_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "consignment_audit_logs_consignment_id_fkey"
            columns: ["consignment_id"]
            isOneToOne: false
            referencedRelation: "completed_consignments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "consignment_audit_logs_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "consignment_documents"
            referencedColumns: ["id"]
          },
        ]
      }
      consignment_documents: {
        Row: {
          category: string
          consignment_id: string
          created_at: string
          document_name: string
          document_type: string
          file_size: number | null
          file_url: string | null
          id: string
          is_current: boolean
          mime_type: string | null
          notes: string | null
          previous_version_id: string | null
          updated_at: string
          uploaded_at: string
          uploaded_by: string
          uploaded_by_name: string
          version: number
        }
        ComputedFields: never
        Insert: {
          category: string
          consignment_id: string
          created_at?: string
          document_name: string
          document_type: string
          file_size?: number | null
          file_url?: string | null
          id?: string
          is_current?: boolean
          mime_type?: string | null
          notes?: string | null
          previous_version_id?: string | null
          updated_at?: string
          uploaded_at?: string
          uploaded_by: string
          uploaded_by_name: string
          version?: number
        }
        Update: {
          category?: string
          consignment_id?: string
          created_at?: string
          document_name?: string
          document_type?: string
          file_size?: number | null
          file_url?: string | null
          id?: string
          is_current?: boolean
          mime_type?: string | null
          notes?: string | null
          previous_version_id?: string | null
          updated_at?: string
          uploaded_at?: string
          uploaded_by?: string
          uploaded_by_name?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "consignment_documents_consignment_id_fkey"
            columns: ["consignment_id"]
            isOneToOne: false
            referencedRelation: "completed_consignments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "consignment_documents_previous_version_id_fkey"
            columns: ["previous_version_id"]
            isOneToOne: false
            referencedRelation: "consignment_documents"
            referencedColumns: ["id"]
          },
        ]
      }
      consignment_events: {
        Row: {
          actor_id: string | null
          consignment_id: string | null
          consignment_ref: string | null
          created_at: string
          event_type: string
          id: string
          payload: Json | null
          source_department: string | null
        }
        ComputedFields: never
        Insert: {
          actor_id?: string | null
          consignment_id?: string | null
          consignment_ref?: string | null
          created_at?: string
          event_type: string
          id?: string
          payload?: Json | null
          source_department?: string | null
        }
        Update: {
          actor_id?: string | null
          consignment_id?: string | null
          consignment_ref?: string | null
          created_at?: string
          event_type?: string
          id?: string
          payload?: Json | null
          source_department?: string | null
        }
        Relationships: []
      }
      consignment_workflows: {
        Row: {
          assigned_officer: string | null
          assigned_officer_id: string | null
          awb_number: string | null
          bl_number: string | null
          cargo_description: string | null
          cargo_released_at: string | null
          cargo_released_by: string | null
          cif_value: number | null
          client_contact: string | null
          client_id: string | null
          client_name: string
          consignment_ref: string
          consolidation_id: string | null
          container_number: string | null
          created_at: string
          created_by: string | null
          current_stage: string
          customs_declared_at: string | null
          customs_declared_by: string | null
          delivery_completed_at: string | null
          delivery_completed_by: string | null
          delivery_order_number: string | null
          delivery_started_at: string | null
          documentation_completed_at: string | null
          documentation_completed_by: string | null
          documentation_started_at: string | null
          documents_received_at: string | null
          documents_received_by: string | null
          duty_amount: number | null
          duty_paid_at: string | null
          duty_paid_by: string | null
          eta: string | null
          fob_value: number | null
          free_days: number | null
          free_days_start: string | null
          freight_value: number | null
          hs_code: string | null
          icums_declaration_number: string | null
          id: string
          incoterms: string | null
          insurance_value: number | null
          is_urgent: boolean | null
          notes: string | null
          origin_country: string | null
          port_of_discharge: string | null
          port_of_loading: string | null
          port_processing_at: string | null
          port_processing_by: string | null
          shipment_type: string
          shipping_line: string | null
          shipping_line_charges: number | null
          stage_started_at: string | null
          supplier_name: string | null
          terminal: string | null
          terminal_charges: number | null
          truck_assigned_at: string | null
          truck_assigned_by: string | null
          trucking_trip_id: string | null
          updated_at: string
          vessel_name: string | null
          volume_cbm: number | null
          voyage_number: string | null
          weight_kg: number | null
        }
        ComputedFields: never
        Insert: {
          assigned_officer?: string | null
          assigned_officer_id?: string | null
          awb_number?: string | null
          bl_number?: string | null
          cargo_description?: string | null
          cargo_released_at?: string | null
          cargo_released_by?: string | null
          cif_value?: number | null
          client_contact?: string | null
          client_id?: string | null
          client_name: string
          consignment_ref: string
          consolidation_id?: string | null
          container_number?: string | null
          created_at?: string
          created_by?: string | null
          current_stage?: string
          customs_declared_at?: string | null
          customs_declared_by?: string | null
          delivery_completed_at?: string | null
          delivery_completed_by?: string | null
          delivery_order_number?: string | null
          delivery_started_at?: string | null
          documentation_completed_at?: string | null
          documentation_completed_by?: string | null
          documentation_started_at?: string | null
          documents_received_at?: string | null
          documents_received_by?: string | null
          duty_amount?: number | null
          duty_paid_at?: string | null
          duty_paid_by?: string | null
          eta?: string | null
          fob_value?: number | null
          free_days?: number | null
          free_days_start?: string | null
          freight_value?: number | null
          hs_code?: string | null
          icums_declaration_number?: string | null
          id?: string
          incoterms?: string | null
          insurance_value?: number | null
          is_urgent?: boolean | null
          notes?: string | null
          origin_country?: string | null
          port_of_discharge?: string | null
          port_of_loading?: string | null
          port_processing_at?: string | null
          port_processing_by?: string | null
          shipment_type?: string
          shipping_line?: string | null
          shipping_line_charges?: number | null
          stage_started_at?: string | null
          supplier_name?: string | null
          terminal?: string | null
          terminal_charges?: number | null
          truck_assigned_at?: string | null
          truck_assigned_by?: string | null
          trucking_trip_id?: string | null
          updated_at?: string
          vessel_name?: string | null
          volume_cbm?: number | null
          voyage_number?: string | null
          weight_kg?: number | null
        }
        Update: {
          assigned_officer?: string | null
          assigned_officer_id?: string | null
          awb_number?: string | null
          bl_number?: string | null
          cargo_description?: string | null
          cargo_released_at?: string | null
          cargo_released_by?: string | null
          cif_value?: number | null
          client_contact?: string | null
          client_id?: string | null
          client_name?: string
          consignment_ref?: string
          consolidation_id?: string | null
          container_number?: string | null
          created_at?: string
          created_by?: string | null
          current_stage?: string
          customs_declared_at?: string | null
          customs_declared_by?: string | null
          delivery_completed_at?: string | null
          delivery_completed_by?: string | null
          delivery_order_number?: string | null
          delivery_started_at?: string | null
          documentation_completed_at?: string | null
          documentation_completed_by?: string | null
          documentation_started_at?: string | null
          documents_received_at?: string | null
          documents_received_by?: string | null
          duty_amount?: number | null
          duty_paid_at?: string | null
          duty_paid_by?: string | null
          eta?: string | null
          fob_value?: number | null
          free_days?: number | null
          free_days_start?: string | null
          freight_value?: number | null
          hs_code?: string | null
          icums_declaration_number?: string | null
          id?: string
          incoterms?: string | null
          insurance_value?: number | null
          is_urgent?: boolean | null
          notes?: string | null
          origin_country?: string | null
          port_of_discharge?: string | null
          port_of_loading?: string | null
          port_processing_at?: string | null
          port_processing_by?: string | null
          shipment_type?: string
          shipping_line?: string | null
          shipping_line_charges?: number | null
          stage_started_at?: string | null
          supplier_name?: string | null
          terminal?: string | null
          terminal_charges?: number | null
          truck_assigned_at?: string | null
          truck_assigned_by?: string | null
          trucking_trip_id?: string | null
          updated_at?: string
          vessel_name?: string | null
          volume_cbm?: number | null
          voyage_number?: string | null
          weight_kg?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "consignment_workflows_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      consolidation_documents: {
        Row: {
          approved_date: string | null
          consolidation_id: string
          created_at: string
          document_number: string
          document_type: string
          file_url: string | null
          id: string
          issued_by: string | null
          issued_date: string | null
          notes: string | null
          shipper_id: string | null
          status: string | null
          submitted_date: string | null
        }
        ComputedFields: never
        Insert: {
          approved_date?: string | null
          consolidation_id: string
          created_at?: string
          document_number: string
          document_type: string
          file_url?: string | null
          id?: string
          issued_by?: string | null
          issued_date?: string | null
          notes?: string | null
          shipper_id?: string | null
          status?: string | null
          submitted_date?: string | null
        }
        Update: {
          approved_date?: string | null
          consolidation_id?: string
          created_at?: string
          document_number?: string
          document_type?: string
          file_url?: string | null
          id?: string
          issued_by?: string | null
          issued_date?: string | null
          notes?: string | null
          shipper_id?: string | null
          status?: string | null
          submitted_date?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "consolidation_documents_consolidation_id_fkey"
            columns: ["consolidation_id"]
            isOneToOne: false
            referencedRelation: "consolidations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "consolidation_documents_shipper_id_fkey"
            columns: ["shipper_id"]
            isOneToOne: false
            referencedRelation: "consolidation_shippers"
            referencedColumns: ["id"]
          },
        ]
      }
      consolidation_shippers: {
        Row: {
          cargo_status: string | null
          cbm: number | null
          consignee_address: string | null
          consignee_name: string
          consolidation_id: string
          created_at: string
          customs_status: string | null
          description: string | null
          documentation_fee: number | null
          duty_amount: number | null
          freight_charge: number | null
          gross_weight: number | null
          handling_charge: number | null
          house_awb_number: string | null
          house_bl_number: string | null
          hs_code: string | null
          hs_description: string | null
          icums_ref: string | null
          id: string
          invoice_number: string | null
          invoiced: boolean | null
          net_weight: number | null
          notify_party: string | null
          package_type: string | null
          packages: number | null
          paid: boolean | null
          received_by: string | null
          received_date: string | null
          release_status: string | null
          remarks: string | null
          shipper_address: string | null
          shipper_name: string
          storage_charge: number | null
          tally_confirmed: boolean | null
          tax_amount: number | null
          total_charge: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cargo_status?: string | null
          cbm?: number | null
          consignee_address?: string | null
          consignee_name: string
          consolidation_id: string
          created_at?: string
          customs_status?: string | null
          description?: string | null
          documentation_fee?: number | null
          duty_amount?: number | null
          freight_charge?: number | null
          gross_weight?: number | null
          handling_charge?: number | null
          house_awb_number?: string | null
          house_bl_number?: string | null
          hs_code?: string | null
          hs_description?: string | null
          icums_ref?: string | null
          id?: string
          invoice_number?: string | null
          invoiced?: boolean | null
          net_weight?: number | null
          notify_party?: string | null
          package_type?: string | null
          packages?: number | null
          paid?: boolean | null
          received_by?: string | null
          received_date?: string | null
          release_status?: string | null
          remarks?: string | null
          shipper_address?: string | null
          shipper_name: string
          storage_charge?: number | null
          tally_confirmed?: boolean | null
          tax_amount?: number | null
          total_charge?: number | null
          updated_at?: string
        }
        Update: {
          cargo_status?: string | null
          cbm?: number | null
          consignee_address?: string | null
          consignee_name?: string
          consolidation_id?: string
          created_at?: string
          customs_status?: string | null
          description?: string | null
          documentation_fee?: number | null
          duty_amount?: number | null
          freight_charge?: number | null
          gross_weight?: number | null
          handling_charge?: number | null
          house_awb_number?: string | null
          house_bl_number?: string | null
          hs_code?: string | null
          hs_description?: string | null
          icums_ref?: string | null
          id?: string
          invoice_number?: string | null
          invoiced?: boolean | null
          net_weight?: number | null
          notify_party?: string | null
          package_type?: string | null
          packages?: number | null
          paid?: boolean | null
          received_by?: string | null
          received_date?: string | null
          release_status?: string | null
          remarks?: string | null
          shipper_address?: string | null
          shipper_name?: string
          storage_charge?: number | null
          tally_confirmed?: boolean | null
          tax_amount?: number | null
          total_charge?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "consolidation_shippers_consolidation_id_fkey"
            columns: ["consolidation_id"]
            isOneToOne: false
            referencedRelation: "consolidations"
            referencedColumns: ["id"]
          },
        ]
      }
      consolidations: {
        Row: {
          carrier: string
          consolidation_ref: string
          container_number: string | null
          container_type: string | null
          created_at: string
          created_by: string | null
          cutoff_date: string | null
          destination: string
          eta: string | null
          etd: string | null
          flight: string | null
          id: string
          master_awb_number: string | null
          master_bl_number: string | null
          origin: string
          port: string | null
          shippers_count: number | null
          status: string
          stuffing_date: string | null
          total_cbm: number | null
          total_packages: number | null
          total_weight: number | null
          type: string
          updated_at: string
          vessel: string | null
          voyage: string | null
          warehouse: string | null
        }
        ComputedFields: never
        Insert: {
          carrier: string
          consolidation_ref: string
          container_number?: string | null
          container_type?: string | null
          created_at?: string
          created_by?: string | null
          cutoff_date?: string | null
          destination: string
          eta?: string | null
          etd?: string | null
          flight?: string | null
          id?: string
          master_awb_number?: string | null
          master_bl_number?: string | null
          origin: string
          port?: string | null
          shippers_count?: number | null
          status?: string
          stuffing_date?: string | null
          total_cbm?: number | null
          total_packages?: number | null
          total_weight?: number | null
          type?: string
          updated_at?: string
          vessel?: string | null
          voyage?: string | null
          warehouse?: string | null
        }
        Update: {
          carrier?: string
          consolidation_ref?: string
          container_number?: string | null
          container_type?: string | null
          created_at?: string
          created_by?: string | null
          cutoff_date?: string | null
          destination?: string
          eta?: string | null
          etd?: string | null
          flight?: string | null
          id?: string
          master_awb_number?: string | null
          master_bl_number?: string | null
          origin?: string
          port?: string | null
          shippers_count?: number | null
          status?: string
          stuffing_date?: string | null
          total_cbm?: number | null
          total_packages?: number | null
          total_weight?: number | null
          type?: string
          updated_at?: string
          vessel?: string | null
          voyage?: string | null
          warehouse?: string | null
        }
        Relationships: []
      }
      customer_contacts: {
        Row: {
          created_at: string
          customer_id: string
          email: string | null
          id: string
          is_primary: boolean | null
          name: string
          phone: string | null
          role: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_id: string
          email?: string | null
          id?: string
          is_primary?: boolean | null
          name: string
          phone?: string | null
          role?: string | null
        }
        Update: {
          created_at?: string
          customer_id?: string
          email?: string | null
          id?: string
          is_primary?: boolean | null
          name?: string
          phone?: string | null
          role?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "customer_contacts_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_documents: {
        Row: {
          created_at: string
          customer_id: string
          document_type: string
          expiry_date: string | null
          file_size: string | null
          file_url: string | null
          id: string
          name: string
          status: string | null
          upload_date: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_id: string
          document_type?: string
          expiry_date?: string | null
          file_size?: string | null
          file_url?: string | null
          id?: string
          name: string
          status?: string | null
          upload_date?: string | null
        }
        Update: {
          created_at?: string
          customer_id?: string
          document_type?: string
          expiry_date?: string | null
          file_size?: string | null
          file_url?: string | null
          id?: string
          name?: string
          status?: string | null
          upload_date?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "customer_documents_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      customers: {
        Row: {
          address: string | null
          city: string | null
          company_name: string
          company_type: string
          contact_name: string | null
          country: string | null
          created_at: string
          created_by: string | null
          credit_limit: number | null
          credit_status: string | null
          customer_code: string | null
          email: string
          id: string
          industry: string | null
          is_active: boolean | null
          notes: string | null
          outstanding_balance: number | null
          phone: string | null
          registration_number: string | null
          status: string
          tin_number: string | null
          total_shipments: number | null
          trade_name: string | null
          updated_at: string
          warehouse_destinations: string[] | null
          website: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          city?: string | null
          company_name: string
          company_type?: string
          contact_name?: string | null
          country?: string | null
          created_at?: string
          created_by?: string | null
          credit_limit?: number | null
          credit_status?: string | null
          customer_code?: string | null
          email: string
          id?: string
          industry?: string | null
          is_active?: boolean | null
          notes?: string | null
          outstanding_balance?: number | null
          phone?: string | null
          registration_number?: string | null
          status?: string
          tin_number?: string | null
          total_shipments?: number | null
          trade_name?: string | null
          updated_at?: string
          warehouse_destinations?: string[] | null
          website?: string | null
        }
        Update: {
          address?: string | null
          city?: string | null
          company_name?: string
          company_type?: string
          contact_name?: string | null
          country?: string | null
          created_at?: string
          created_by?: string | null
          credit_limit?: number | null
          credit_status?: string | null
          customer_code?: string | null
          email?: string
          id?: string
          industry?: string | null
          is_active?: boolean | null
          notes?: string | null
          outstanding_balance?: number | null
          phone?: string | null
          registration_number?: string | null
          status?: string
          tin_number?: string | null
          total_shipments?: number | null
          trade_name?: string | null
          updated_at?: string
          warehouse_destinations?: string[] | null
          website?: string | null
        }
        Relationships: []
      }
      demurrage_records: {
        Row: {
          consolidation_id: string
          container_number: string
          created_at: string
          current_days: number | null
          daily_rate: number | null
          demurrage_days: number | null
          free_time_days: number | null
          free_time_end: string
          free_time_start: string
          id: string
          last_updated: string | null
          status: string | null
          storage_days: number | null
          storage_rate: number | null
          total_demurrage: number | null
          total_storage: number | null
        }
        ComputedFields: never
        Insert: {
          consolidation_id: string
          container_number: string
          created_at?: string
          current_days?: number | null
          daily_rate?: number | null
          demurrage_days?: number | null
          free_time_days?: number | null
          free_time_end: string
          free_time_start: string
          id?: string
          last_updated?: string | null
          status?: string | null
          storage_days?: number | null
          storage_rate?: number | null
          total_demurrage?: number | null
          total_storage?: number | null
        }
        Update: {
          consolidation_id?: string
          container_number?: string
          created_at?: string
          current_days?: number | null
          daily_rate?: number | null
          demurrage_days?: number | null
          free_time_days?: number | null
          free_time_end?: string
          free_time_start?: string
          id?: string
          last_updated?: string | null
          status?: string | null
          storage_days?: number | null
          storage_rate?: number | null
          total_demurrage?: number | null
          total_storage?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "demurrage_records_consolidation_id_fkey"
            columns: ["consolidation_id"]
            isOneToOne: false
            referencedRelation: "consolidations"
            referencedColumns: ["id"]
          },
        ]
      }
      drivers: {
        Row: {
          created_at: string
          id: string
          license_expiry: string | null
          license_number: string | null
          name: string
          phone: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          license_expiry?: string | null
          license_number?: string | null
          name: string
          phone?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          license_expiry?: string | null
          license_number?: string | null
          name?: string
          phone?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      exchange_rates: {
        Row: {
          created_at: string
          effective_date: string
          from_currency: string
          id: string
          rate: number
          to_currency: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          effective_date?: string
          from_currency: string
          id?: string
          rate: number
          to_currency?: string
        }
        Update: {
          created_at?: string
          effective_date?: string
          from_currency?: string
          id?: string
          rate?: number
          to_currency?: string
        }
        Relationships: []
      }
      expense_vouchers: {
        Row: {
          account_no: string | null
          category: string
          category_other: string | null
          created_at: string
          description: string | null
          id: string
          items: NonNullable<Json>
          job_ref: string | null
          paid_to: string
          payment_method: string
          review_note: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          submitted_by: string
          total_amount: number
          updated_at: string
          voucher_date: string
          voucher_no: string | null
          voucher_type: string
        }
        ComputedFields: never
        Insert: {
          account_no?: string | null
          category: string
          category_other?: string | null
          created_at?: string
          description?: string | null
          id?: string
          items?: NonNullable<Json>
          job_ref?: string | null
          paid_to: string
          payment_method?: string
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          submitted_by?: string
          total_amount?: number
          updated_at?: string
          voucher_date?: string
          voucher_no?: string | null
          voucher_type?: string
        }
        Update: {
          account_no?: string | null
          category?: string
          category_other?: string | null
          created_at?: string
          description?: string | null
          id?: string
          items?: NonNullable<Json>
          job_ref?: string | null
          paid_to?: string
          payment_method?: string
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          submitted_by?: string
          total_amount?: number
          updated_at?: string
          voucher_date?: string
          voucher_no?: string | null
          voucher_type?: string
        }
        Relationships: []
      }
      finance_audit_logs: {
        Row: {
          action: string
          created_at: string
          details: Json | null
          id: string
          user_id: string | null
          voucher_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          details?: Json | null
          id?: string
          user_id?: string | null
          voucher_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          details?: Json | null
          id?: string
          user_id?: string | null
          voucher_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "finance_audit_logs_voucher_id_fkey"
            columns: ["voucher_id"]
            isOneToOne: false
            referencedRelation: "vouchers"
            referencedColumns: ["id"]
          },
        ]
      }
      finance_expenses: {
        Row: {
          amount: number
          approved_by: string | null
          category: string
          consignment_id: string | null
          created_at: string
          currency: string
          description: string
          exchange_rate: number
          expense_date: string
          expense_ref: string
          ghs_equivalent: number
          id: string
          notes: string | null
          paid_date: string | null
          requested_by: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          approved_by?: string | null
          category?: string
          consignment_id?: string | null
          created_at?: string
          currency?: string
          description: string
          exchange_rate?: number
          expense_date?: string
          expense_ref: string
          ghs_equivalent?: number
          id?: string
          notes?: string | null
          paid_date?: string | null
          requested_by?: string
          status?: string
          updated_at?: string
        }
        Update: {
          amount?: number
          approved_by?: string | null
          category?: string
          consignment_id?: string | null
          created_at?: string
          currency?: string
          description?: string
          exchange_rate?: number
          expense_date?: string
          expense_ref?: string
          ghs_equivalent?: number
          id?: string
          notes?: string | null
          paid_date?: string | null
          requested_by?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      finance_invoices: {
        Row: {
          approval_date: string | null
          approved_by: string | null
          consignment_id: string | null
          consolidation_ref: string | null
          created_at: string
          created_by: string
          currency: string
          customer: string
          customer_id: string
          description: string | null
          due_date: string
          exchange_rate: number
          ghs_equivalent: number
          id: string
          invoice_number: string
          invoice_type: string
          issue_date: string
          job_ref: string | null
          notes: string | null
          paid_amount: number
          paid_date: string | null
          payment_method: string | null
          service_type: string
          shipment_ref: string | null
          status: string
          subtotal: number
          tax_amount: number
          total_amount: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approval_date?: string | null
          approved_by?: string | null
          consignment_id?: string | null
          consolidation_ref?: string | null
          created_at?: string
          created_by?: string
          currency?: string
          customer: string
          customer_id: string
          description?: string | null
          due_date: string
          exchange_rate?: number
          ghs_equivalent?: number
          id?: string
          invoice_number: string
          invoice_type?: string
          issue_date?: string
          job_ref?: string | null
          notes?: string | null
          paid_amount?: number
          paid_date?: string | null
          payment_method?: string | null
          service_type?: string
          shipment_ref?: string | null
          status?: string
          subtotal?: number
          tax_amount?: number
          total_amount?: number
          updated_at?: string
        }
        Update: {
          approval_date?: string | null
          approved_by?: string | null
          consignment_id?: string | null
          consolidation_ref?: string | null
          created_at?: string
          created_by?: string
          currency?: string
          customer?: string
          customer_id?: string
          description?: string | null
          due_date?: string
          exchange_rate?: number
          ghs_equivalent?: number
          id?: string
          invoice_number?: string
          invoice_type?: string
          issue_date?: string
          job_ref?: string | null
          notes?: string | null
          paid_amount?: number
          paid_date?: string | null
          payment_method?: string | null
          service_type?: string
          shipment_ref?: string | null
          status?: string
          subtotal?: number
          tax_amount?: number
          total_amount?: number
          updated_at?: string
        }
        Relationships: []
      }
      finance_job_costs: {
        Row: {
          amount: number
          approval_status: string
          approved_by: string | null
          consolidation_ref: string | null
          cost_category: string
          created_at: string
          created_by: string
          currency: string
          customer: string
          customer_id: string
          description: string
          due_date: string | null
          exchange_rate: number
          ghs_equivalent: number
          id: string
          is_reimbursable: boolean
          job_ref: string
          job_type: string
          paid_amount: number
          paid_date: string | null
          payment_status: string
          shipment_ref: string | null
          updated_at: string
          vendor: string | null
        }
        ComputedFields: never
        Insert: {
          amount?: number
          approval_status?: string
          approved_by?: string | null
          consolidation_ref?: string | null
          cost_category?: string
          created_at?: string
          created_by?: string
          currency?: string
          customer: string
          customer_id: string
          description: string
          due_date?: string | null
          exchange_rate?: number
          ghs_equivalent?: number
          id?: string
          is_reimbursable?: boolean
          job_ref: string
          job_type?: string
          paid_amount?: number
          paid_date?: string | null
          payment_status?: string
          shipment_ref?: string | null
          updated_at?: string
          vendor?: string | null
        }
        Update: {
          amount?: number
          approval_status?: string
          approved_by?: string | null
          consolidation_ref?: string | null
          cost_category?: string
          created_at?: string
          created_by?: string
          currency?: string
          customer?: string
          customer_id?: string
          description?: string
          due_date?: string | null
          exchange_rate?: number
          ghs_equivalent?: number
          id?: string
          is_reimbursable?: boolean
          job_ref?: string
          job_type?: string
          paid_amount?: number
          paid_date?: string | null
          payment_status?: string
          shipment_ref?: string | null
          updated_at?: string
          vendor?: string | null
        }
        Relationships: []
      }
      finance_payables: {
        Row: {
          amount: number
          approval_date: string | null
          approval_status: string | null
          approved_by: string | null
          bank_account: string | null
          consolidation_ref: string | null
          created_at: string
          created_by: string | null
          currency: string | null
          description: string
          due_date: string | null
          exchange_rate: number | null
          ghs_equivalent: number | null
          gpha_ref: string | null
          icums_ref: string | null
          id: string
          invoice_date: string | null
          invoice_number: string | null
          job_ref: string | null
          notes: string | null
          paid_amount: number | null
          paid_date: string | null
          payable_ref: string
          payment_method: string | null
          shipment_ref: string | null
          status: string | null
          updated_at: string
          vendor: string
          vendor_category: string | null
          vendor_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount?: number
          approval_date?: string | null
          approval_status?: string | null
          approved_by?: string | null
          bank_account?: string | null
          consolidation_ref?: string | null
          created_at?: string
          created_by?: string | null
          currency?: string | null
          description: string
          due_date?: string | null
          exchange_rate?: number | null
          ghs_equivalent?: number | null
          gpha_ref?: string | null
          icums_ref?: string | null
          id?: string
          invoice_date?: string | null
          invoice_number?: string | null
          job_ref?: string | null
          notes?: string | null
          paid_amount?: number | null
          paid_date?: string | null
          payable_ref: string
          payment_method?: string | null
          shipment_ref?: string | null
          status?: string | null
          updated_at?: string
          vendor: string
          vendor_category?: string | null
          vendor_id?: string | null
        }
        Update: {
          amount?: number
          approval_date?: string | null
          approval_status?: string | null
          approved_by?: string | null
          bank_account?: string | null
          consolidation_ref?: string | null
          created_at?: string
          created_by?: string | null
          currency?: string | null
          description?: string
          due_date?: string | null
          exchange_rate?: number | null
          ghs_equivalent?: number | null
          gpha_ref?: string | null
          icums_ref?: string | null
          id?: string
          invoice_date?: string | null
          invoice_number?: string | null
          job_ref?: string | null
          notes?: string | null
          paid_amount?: number | null
          paid_date?: string | null
          payable_ref?: string
          payment_method?: string | null
          shipment_ref?: string | null
          status?: string | null
          updated_at?: string
          vendor?: string
          vendor_category?: string | null
          vendor_id?: string | null
        }
        Relationships: []
      }
      finance_payments: {
        Row: {
          amount: number
          approval_date: string | null
          approval_status: string | null
          approved_by: string | null
          bank_account: string | null
          category: string | null
          created_at: string
          created_by: string | null
          currency: string | null
          customer: string | null
          customer_id: string | null
          description: string | null
          exchange_rate: number | null
          ghs_equivalent: number | null
          id: string
          invoice_id: string | null
          invoice_number: string | null
          method: string | null
          notes: string | null
          payable_id: string | null
          payable_ref: string | null
          payment_date: string | null
          payment_ref: string
          status: string | null
          transaction_ref: string | null
          type: string
          updated_at: string
          value_date: string | null
          vendor: string | null
        }
        ComputedFields: never
        Insert: {
          amount?: number
          approval_date?: string | null
          approval_status?: string | null
          approved_by?: string | null
          bank_account?: string | null
          category?: string | null
          created_at?: string
          created_by?: string | null
          currency?: string | null
          customer?: string | null
          customer_id?: string | null
          description?: string | null
          exchange_rate?: number | null
          ghs_equivalent?: number | null
          id?: string
          invoice_id?: string | null
          invoice_number?: string | null
          method?: string | null
          notes?: string | null
          payable_id?: string | null
          payable_ref?: string | null
          payment_date?: string | null
          payment_ref: string
          status?: string | null
          transaction_ref?: string | null
          type?: string
          updated_at?: string
          value_date?: string | null
          vendor?: string | null
        }
        Update: {
          amount?: number
          approval_date?: string | null
          approval_status?: string | null
          approved_by?: string | null
          bank_account?: string | null
          category?: string | null
          created_at?: string
          created_by?: string | null
          currency?: string | null
          customer?: string | null
          customer_id?: string | null
          description?: string | null
          exchange_rate?: number | null
          ghs_equivalent?: number | null
          id?: string
          invoice_id?: string | null
          invoice_number?: string | null
          method?: string | null
          notes?: string | null
          payable_id?: string | null
          payable_ref?: string | null
          payment_date?: string | null
          payment_ref?: string
          status?: string | null
          transaction_ref?: string | null
          type?: string
          updated_at?: string
          value_date?: string | null
          vendor?: string | null
        }
        Relationships: []
      }
      finance_receivables: {
        Row: {
          aging_bucket: string | null
          collection_notes: string | null
          created_at: string
          credit_status: string | null
          currency: string | null
          customer: string
          customer_id: string
          days_outstanding: number | null
          due_date: string
          ghs_equivalent: number | null
          id: string
          invoice_id: string | null
          invoice_number: string
          issue_date: string
          last_contact_date: string | null
          last_payment_date: string | null
          original_amount: number
          outstanding_amount: number | null
          paid_amount: number | null
          status: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          aging_bucket?: string | null
          collection_notes?: string | null
          created_at?: string
          credit_status?: string | null
          currency?: string | null
          customer: string
          customer_id: string
          days_outstanding?: number | null
          due_date: string
          ghs_equivalent?: number | null
          id?: string
          invoice_id?: string | null
          invoice_number: string
          issue_date: string
          last_contact_date?: string | null
          last_payment_date?: string | null
          original_amount?: number
          outstanding_amount?: number | null
          paid_amount?: number | null
          status?: string | null
          updated_at?: string
        }
        Update: {
          aging_bucket?: string | null
          collection_notes?: string | null
          created_at?: string
          credit_status?: string | null
          currency?: string | null
          customer?: string
          customer_id?: string
          days_outstanding?: number | null
          due_date?: string
          ghs_equivalent?: number | null
          id?: string
          invoice_id?: string | null
          invoice_number?: string
          issue_date?: string
          last_contact_date?: string | null
          last_payment_date?: string | null
          original_amount?: number
          outstanding_amount?: number | null
          paid_amount?: number | null
          status?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      fx_rates: {
        Row: {
          base_currency: string
          created_at: string
          fetched_at: string
          id: string
          quote_currency: string
          rate: number
          rate_date: string
          source: string
        }
        ComputedFields: never
        Insert: {
          base_currency: string
          created_at?: string
          fetched_at?: string
          id?: string
          quote_currency?: string
          rate: number
          rate_date?: string
          source?: string
        }
        Update: {
          base_currency?: string
          created_at?: string
          fetched_at?: string
          id?: string
          quote_currency?: string
          rate?: number
          rate_date?: string
          source?: string
        }
        Relationships: []
      }
      hr_access: {
        Row: {
          access_role: string
          created_at: string
          granted_by: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          access_role: string
          created_at?: string
          granted_by: string
          user_id: string
        }
        Update: {
          access_role?: string
          created_at?: string
          granted_by?: string
          user_id?: string
        }
        Relationships: []
      }
      hr_attendance: {
        Row: {
          clock_in: string
          clock_out: string | null
          duty_type: string
          employee_id: string
          id: string
          location: string
          work_date: string
        }
        ComputedFields: never
        Insert: {
          clock_in?: string
          clock_out?: string | null
          duty_type: string
          employee_id: string
          id?: string
          location: string
          work_date?: string
        }
        Update: {
          clock_in?: string
          clock_out?: string | null
          duty_type?: string
          employee_id?: string
          id?: string
          location?: string
          work_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "hr_attendance_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "hr_employees"
            referencedColumns: ["id"]
          },
        ]
      }
      hr_employees: {
        Row: {
          contract_end: string | null
          created_at: string
          department: string
          email: string | null
          employment_type: string
          full_name: string
          id: string
          job_title: string
          leave_entitlement: number
          phone: string | null
          probation_end: string | null
          staff_id: string
          start_date: string
          status: string
          supervisor_user_id: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          contract_end?: string | null
          created_at?: string
          department: string
          email?: string | null
          employment_type?: string
          full_name: string
          id?: string
          job_title: string
          leave_entitlement?: number
          phone?: string | null
          probation_end?: string | null
          staff_id?: string
          start_date: string
          status?: string
          supervisor_user_id?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          contract_end?: string | null
          created_at?: string
          department?: string
          email?: string | null
          employment_type?: string
          full_name?: string
          id?: string
          job_title?: string
          leave_entitlement?: number
          phone?: string | null
          probation_end?: string | null
          staff_id?: string
          start_date?: string
          status?: string
          supervisor_user_id?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      hr_leave_requests: {
        Row: {
          created_at: string
          days: number
          employee_id: string
          end_date: string
          id: string
          leave_type: string
          reason: string
          review_note: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          start_date: string
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          days: number
          employee_id: string
          end_date: string
          id?: string
          leave_type: string
          reason: string
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          start_date: string
          status?: string
        }
        Update: {
          created_at?: string
          days?: number
          employee_id?: string
          end_date?: string
          id?: string
          leave_type?: string
          reason?: string
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          start_date?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "hr_leave_requests_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "hr_employees"
            referencedColumns: ["id"]
          },
        ]
      }
      ledger_entries: {
        Row: {
          account_id: string
          consignment_id: string | null
          created_at: string
          credit: number
          currency: string
          customer_id: string | null
          debit: number
          description: string | null
          entry_date: string
          ghs_equivalent: number
          id: string
          voucher_id: string
          voucher_line_id: string | null
        }
        ComputedFields: never
        Insert: {
          account_id: string
          consignment_id?: string | null
          created_at?: string
          credit?: number
          currency?: string
          customer_id?: string | null
          debit?: number
          description?: string | null
          entry_date: string
          ghs_equivalent?: number
          id?: string
          voucher_id: string
          voucher_line_id?: string | null
        }
        Update: {
          account_id?: string
          consignment_id?: string | null
          created_at?: string
          credit?: number
          currency?: string
          customer_id?: string | null
          debit?: number
          description?: string | null
          entry_date?: string
          ghs_equivalent?: number
          id?: string
          voucher_id?: string
          voucher_line_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ledger_entries_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "chart_of_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ledger_entries_voucher_id_fkey"
            columns: ["voucher_id"]
            isOneToOne: false
            referencedRelation: "vouchers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ledger_entries_voucher_line_id_fkey"
            columns: ["voucher_line_id"]
            isOneToOne: false
            referencedRelation: "voucher_lines"
            referencedColumns: ["id"]
          },
        ]
      }
      login_history: {
        Row: {
          id: string
          ip_address: string | null
          login_at: string
          success: boolean
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          ip_address?: string | null
          login_at?: string
          success?: boolean
          user_agent?: string | null
          user_id: string
        }
        Update: {
          id?: string
          ip_address?: string | null
          login_at?: string
          success?: boolean
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      media_articles: {
        Row: {
          author: string | null
          category: string
          content: string
          content_type: string
          created_at: string
          download_url: string | null
          featured_image: string | null
          id: string
          is_featured: boolean | null
          is_published: boolean | null
          published_at: string | null
          slug: string
          summary: string
          tags: string[] | null
          title: string
          updated_at: string
          video_url: string | null
          views_count: number | null
        }
        ComputedFields: never
        Insert: {
          author?: string | null
          category?: string
          content: string
          content_type?: string
          created_at?: string
          download_url?: string | null
          featured_image?: string | null
          id?: string
          is_featured?: boolean | null
          is_published?: boolean | null
          published_at?: string | null
          slug: string
          summary: string
          tags?: string[] | null
          title: string
          updated_at?: string
          video_url?: string | null
          views_count?: number | null
        }
        Update: {
          author?: string | null
          category?: string
          content?: string
          content_type?: string
          created_at?: string
          download_url?: string | null
          featured_image?: string | null
          id?: string
          is_featured?: boolean | null
          is_published?: boolean | null
          published_at?: string | null
          slug?: string
          summary?: string
          tags?: string[] | null
          title?: string
          updated_at?: string
          video_url?: string | null
          views_count?: number | null
        }
        Relationships: []
      }
      newsletter_subscribers: {
        Row: {
          company: string | null
          email: string
          id: string
          is_active: boolean | null
          name: string
          subscribed_at: string
        }
        ComputedFields: never
        Insert: {
          company?: string | null
          email: string
          id?: string
          is_active?: boolean | null
          name: string
          subscribed_at?: string
        }
        Update: {
          company?: string | null
          email?: string
          id?: string
          is_active?: boolean | null
          name?: string
          subscribed_at?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          action_url: string | null
          category: string
          created_at: string
          id: string
          is_read: boolean
          is_resolved: boolean
          message: string
          metadata: Json | null
          priority: string
          read_at: string | null
          recipient_department: string | null
          recipient_id: string | null
          reference_id: string | null
          reference_type: string | null
          resolved_at: string | null
          sender_id: string | null
          title: string
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          action_url?: string | null
          category?: string
          created_at?: string
          id?: string
          is_read?: boolean
          is_resolved?: boolean
          message: string
          metadata?: Json | null
          priority?: string
          read_at?: string | null
          recipient_department?: string | null
          recipient_id?: string | null
          reference_id?: string | null
          reference_type?: string | null
          resolved_at?: string | null
          sender_id?: string | null
          title: string
          type?: string
          updated_at?: string
        }
        Update: {
          action_url?: string | null
          category?: string
          created_at?: string
          id?: string
          is_read?: boolean
          is_resolved?: boolean
          message?: string
          metadata?: Json | null
          priority?: string
          read_at?: string | null
          recipient_department?: string | null
          recipient_id?: string | null
          reference_id?: string | null
          reference_type?: string | null
          resolved_at?: string | null
          sender_id?: string | null
          title?: string
          type?: string
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          department: Database["public"]["Enums"]["department"]
          email: string
          failed_login_attempts: number
          full_name: string
          id: string
          is_active: boolean
          is_locked: boolean
          last_login_at: string | null
          locked_at: string | null
          must_change_password: boolean
          online_at: string | null
          phone: string | null
          staff_id: string
          updated_at: string
          user_id: string
          username: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          department: Database["public"]["Enums"]["department"]
          email: string
          failed_login_attempts?: number
          full_name: string
          id?: string
          is_active?: boolean
          is_locked?: boolean
          last_login_at?: string | null
          locked_at?: string | null
          must_change_password?: boolean
          online_at?: string | null
          phone?: string | null
          staff_id: string
          updated_at?: string
          user_id: string
          username: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          department?: Database["public"]["Enums"]["department"]
          email?: string
          failed_login_attempts?: number
          full_name?: string
          id?: string
          is_active?: boolean
          is_locked?: boolean
          last_login_at?: string | null
          locked_at?: string | null
          must_change_password?: boolean
          online_at?: string | null
          phone?: string | null
          staff_id?: string
          updated_at?: string
          user_id?: string
          username?: string
        }
        Relationships: []
      }
      registrar_renewals: {
        Row: {
          certificate_number: string | null
          created_at: string
          currency: string | null
          description: string | null
          expiry_date: string
          id: string
          notes: string | null
          registrar_name: string
          registration_type: string
          renewal_date: string | null
          renewal_fee: number | null
          status: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          certificate_number?: string | null
          created_at?: string
          currency?: string | null
          description?: string | null
          expiry_date: string
          id?: string
          notes?: string | null
          registrar_name: string
          registration_type: string
          renewal_date?: string | null
          renewal_fee?: number | null
          status?: string | null
          updated_at?: string
        }
        Update: {
          certificate_number?: string | null
          created_at?: string
          currency?: string | null
          description?: string | null
          expiry_date?: string
          id?: string
          notes?: string | null
          registrar_name?: string
          registration_type?: string
          renewal_date?: string | null
          renewal_fee?: number | null
          status?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      shipping_line_documents: {
        Row: {
          bl_number: string | null
          container_number: string | null
          created_at: string
          document_name: string
          document_type: string
          eta: string | null
          file_size: string | null
          file_url: string | null
          free_days: number | null
          id: string
          notes: string | null
          shipping_line: string
          updated_at: string
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          bl_number?: string | null
          container_number?: string | null
          created_at?: string
          document_name: string
          document_type?: string
          eta?: string | null
          file_size?: string | null
          file_url?: string | null
          free_days?: number | null
          id?: string
          notes?: string | null
          shipping_line: string
          updated_at?: string
          uploaded_by?: string | null
        }
        Update: {
          bl_number?: string | null
          container_number?: string | null
          created_at?: string
          document_name?: string
          document_type?: string
          eta?: string | null
          file_size?: string | null
          file_url?: string | null
          free_days?: number | null
          id?: string
          notes?: string | null
          shipping_line?: string
          updated_at?: string
          uploaded_by?: string | null
        }
        Relationships: []
      }
      tax_filings: {
        Row: {
          amount: number | null
          created_at: string
          currency: string | null
          due_date: string
          filing_date: string | null
          id: string
          notes: string | null
          payment_ref: string | null
          period: string
          reference_number: string | null
          status: string | null
          tax_type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          created_at?: string
          currency?: string | null
          due_date: string
          filing_date?: string | null
          id?: string
          notes?: string | null
          payment_ref?: string | null
          period: string
          reference_number?: string | null
          status?: string | null
          tax_type: string
          updated_at?: string
        }
        Update: {
          amount?: number | null
          created_at?: string
          currency?: string | null
          due_date?: string
          filing_date?: string | null
          id?: string
          notes?: string | null
          payment_ref?: string | null
          period?: string
          reference_number?: string | null
          status?: string | null
          tax_type?: string
          updated_at?: string
        }
        Relationships: []
      }
      trip_gps_logs: {
        Row: {
          accuracy: number | null
          created_at: string
          heading: number | null
          id: string
          latitude: number
          longitude: number
          recorded_at: string
          speed: number | null
          trip_id: string
        }
        ComputedFields: never
        Insert: {
          accuracy?: number | null
          created_at?: string
          heading?: number | null
          id?: string
          latitude: number
          longitude: number
          recorded_at?: string
          speed?: number | null
          trip_id: string
        }
        Update: {
          accuracy?: number | null
          created_at?: string
          heading?: number | null
          id?: string
          latitude?: number
          longitude?: number
          recorded_at?: string
          speed?: number | null
          trip_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "trip_gps_logs_trip_id_fkey"
            columns: ["trip_id"]
            isOneToOne: false
            referencedRelation: "trucking_trips"
            referencedColumns: ["id"]
          },
        ]
      }
      trucking_jobs: {
        Row: {
          completed_at: string | null
          consignment_id: string | null
          consignment_ref: string | null
          created_at: string
          created_by: string | null
          destination: string | null
          driver_id: string | null
          id: string
          job_ref: string | null
          origin: string | null
          started_at: string | null
          status: string
          tracking_link: string | null
          truck_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          consignment_id?: string | null
          consignment_ref?: string | null
          created_at?: string
          created_by?: string | null
          destination?: string | null
          driver_id?: string | null
          id?: string
          job_ref?: string | null
          origin?: string | null
          started_at?: string | null
          status?: string
          tracking_link?: string | null
          truck_id?: string | null
          updated_at?: string
        }
        Update: {
          completed_at?: string | null
          consignment_id?: string | null
          consignment_ref?: string | null
          created_at?: string
          created_by?: string | null
          destination?: string | null
          driver_id?: string | null
          id?: string
          job_ref?: string | null
          origin?: string | null
          started_at?: string | null
          status?: string
          tracking_link?: string | null
          truck_id?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      trucking_trips: {
        Row: {
          actual_end_time: string | null
          actual_start_time: string | null
          advance_deposit: number | null
          arrived_at_pickup_time: string | null
          bl_number: string | null
          cargo_description: string | null
          consignment_id: string | null
          container_number: string | null
          container_return_date: string | null
          container_return_location: string | null
          container_returned: boolean | null
          cost_per_km: number | null
          created_at: string
          customer: string | null
          customer_accepted: boolean | null
          customer_accepted_at: string | null
          customer_email: string | null
          customer_id: string | null
          customer_phone: string | null
          delivery_confirmed_by: string | null
          delivery_date: string | null
          delivery_lat: number | null
          delivery_lng: number | null
          delivery_location: string | null
          delivery_otp: string | null
          destination: string
          distance_km: number | null
          driver_id: string
          driver_name: string | null
          driver_payment: number | null
          driver_phone: string | null
          estimated_delivery_time: string | null
          fuel_cost: number | null
          id: string
          misc_cost: number | null
          notes: string | null
          origin: string
          pickup_date: string | null
          pickup_lat: number | null
          pickup_lng: number | null
          pickup_location: string | null
          pod_captured_at: string | null
          pod_distance_m: number | null
          pod_lat: number | null
          pod_lng: number | null
          pod_url: string | null
          route_eta_seconds: number | null
          route_polyline: string | null
          status: string
          toll_cost: number | null
          tracking_active: boolean | null
          tracking_token: string | null
          tracking_url: string | null
          trip_cost: number | null
          trip_cost_paid: boolean | null
          truck_id: string
          truck_number: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          actual_end_time?: string | null
          actual_start_time?: string | null
          advance_deposit?: number | null
          arrived_at_pickup_time?: string | null
          bl_number?: string | null
          cargo_description?: string | null
          consignment_id?: string | null
          container_number?: string | null
          container_return_date?: string | null
          container_return_location?: string | null
          container_returned?: boolean | null
          cost_per_km?: number | null
          created_at?: string
          customer?: string | null
          customer_accepted?: boolean | null
          customer_accepted_at?: string | null
          customer_email?: string | null
          customer_id?: string | null
          customer_phone?: string | null
          delivery_confirmed_by?: string | null
          delivery_date?: string | null
          delivery_lat?: number | null
          delivery_lng?: number | null
          delivery_location?: string | null
          delivery_otp?: string | null
          destination: string
          distance_km?: number | null
          driver_id: string
          driver_name?: string | null
          driver_payment?: number | null
          driver_phone?: string | null
          estimated_delivery_time?: string | null
          fuel_cost?: number | null
          id?: string
          misc_cost?: number | null
          notes?: string | null
          origin: string
          pickup_date?: string | null
          pickup_lat?: number | null
          pickup_lng?: number | null
          pickup_location?: string | null
          pod_captured_at?: string | null
          pod_distance_m?: number | null
          pod_lat?: number | null
          pod_lng?: number | null
          pod_url?: string | null
          route_eta_seconds?: number | null
          route_polyline?: string | null
          status?: string
          toll_cost?: number | null
          tracking_active?: boolean | null
          tracking_token?: string | null
          tracking_url?: string | null
          trip_cost?: number | null
          trip_cost_paid?: boolean | null
          truck_id: string
          truck_number?: string | null
          updated_at?: string
        }
        Update: {
          actual_end_time?: string | null
          actual_start_time?: string | null
          advance_deposit?: number | null
          arrived_at_pickup_time?: string | null
          bl_number?: string | null
          cargo_description?: string | null
          consignment_id?: string | null
          container_number?: string | null
          container_return_date?: string | null
          container_return_location?: string | null
          container_returned?: boolean | null
          cost_per_km?: number | null
          created_at?: string
          customer?: string | null
          customer_accepted?: boolean | null
          customer_accepted_at?: string | null
          customer_email?: string | null
          customer_id?: string | null
          customer_phone?: string | null
          delivery_confirmed_by?: string | null
          delivery_date?: string | null
          delivery_lat?: number | null
          delivery_lng?: number | null
          delivery_location?: string | null
          delivery_otp?: string | null
          destination?: string
          distance_km?: number | null
          driver_id?: string
          driver_name?: string | null
          driver_payment?: number | null
          driver_phone?: string | null
          estimated_delivery_time?: string | null
          fuel_cost?: number | null
          id?: string
          misc_cost?: number | null
          notes?: string | null
          origin?: string
          pickup_date?: string | null
          pickup_lat?: number | null
          pickup_lng?: number | null
          pickup_location?: string | null
          pod_captured_at?: string | null
          pod_distance_m?: number | null
          pod_lat?: number | null
          pod_lng?: number | null
          pod_url?: string | null
          route_eta_seconds?: number | null
          route_polyline?: string | null
          status?: string
          toll_cost?: number | null
          tracking_active?: boolean | null
          tracking_token?: string | null
          tracking_url?: string | null
          trip_cost?: number | null
          trip_cost_paid?: boolean | null
          truck_id?: string
          truck_number?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "trucking_trips_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "trucking_trips_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "trucking_trips_truck_id_fkey"
            columns: ["truck_id"]
            isOneToOne: false
            referencedRelation: "trucks"
            referencedColumns: ["id"]
          },
        ]
      }
      trucks: {
        Row: {
          capacity: string | null
          created_at: string
          id: string
          make: string
          model: string
          registration_number: string
          status: string
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          capacity?: string | null
          created_at?: string
          id?: string
          make: string
          model: string
          registration_number: string
          status?: string
          type?: string
          updated_at?: string
        }
        Update: {
          capacity?: string | null
          created_at?: string
          id?: string
          make?: string
          model?: string
          registration_number?: string
          status?: string
          type?: string
          updated_at?: string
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
      voucher_lines: {
        Row: {
          account_id: string
          created_at: string
          credit: number
          debit: number
          description: string | null
          id: string
          line_no: number
          voucher_id: string
        }
        ComputedFields: never
        Insert: {
          account_id: string
          created_at?: string
          credit?: number
          debit?: number
          description?: string | null
          id?: string
          line_no?: number
          voucher_id: string
        }
        Update: {
          account_id?: string
          created_at?: string
          credit?: number
          debit?: number
          description?: string | null
          id?: string
          line_no?: number
          voucher_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "voucher_lines_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "chart_of_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "voucher_lines_voucher_id_fkey"
            columns: ["voucher_id"]
            isOneToOne: false
            referencedRelation: "vouchers"
            referencedColumns: ["id"]
          },
        ]
      }
      vouchers: {
        Row: {
          bank_connection_id: string | null
          consignment_id: string | null
          created_at: string
          created_by: string | null
          currency: string
          customer_id: string | null
          exchange_rate: number
          ghs_equivalent: number
          id: string
          invoice_id: string | null
          narration: string | null
          party_name: string | null
          payment_method: string | null
          posted_at: string | null
          posted_by: string | null
          reference: string | null
          status: string
          total_amount: number
          updated_at: string
          voucher_date: string
          voucher_no: string | null
          voucher_type: string
        }
        ComputedFields: never
        Insert: {
          bank_connection_id?: string | null
          consignment_id?: string | null
          created_at?: string
          created_by?: string | null
          currency?: string
          customer_id?: string | null
          exchange_rate?: number
          ghs_equivalent?: number
          id?: string
          invoice_id?: string | null
          narration?: string | null
          party_name?: string | null
          payment_method?: string | null
          posted_at?: string | null
          posted_by?: string | null
          reference?: string | null
          status?: string
          total_amount?: number
          updated_at?: string
          voucher_date?: string
          voucher_no?: string | null
          voucher_type: string
        }
        Update: {
          bank_connection_id?: string | null
          consignment_id?: string | null
          created_at?: string
          created_by?: string | null
          currency?: string
          customer_id?: string | null
          exchange_rate?: number
          ghs_equivalent?: number
          id?: string
          invoice_id?: string | null
          narration?: string | null
          party_name?: string | null
          payment_method?: string | null
          posted_at?: string | null
          posted_by?: string | null
          reference?: string | null
          status?: string
          total_amount?: number
          updated_at?: string
          voucher_date?: string
          voucher_no?: string | null
          voucher_type?: string
        }
        Relationships: []
      }
      welfare_policies: {
        Row: {
          benefit_amount: number | null
          created_at: string
          created_by: string
          eligibility: string
          id: string
          max_amount: number | null
          name: string
          no_limit: boolean
          status: string
          updated_at: string
          version: number
        }
        ComputedFields: never
        Insert: {
          benefit_amount?: number | null
          created_at?: string
          created_by: string
          eligibility?: string
          id?: string
          max_amount?: number | null
          name: string
          no_limit?: boolean
          status?: string
          updated_at?: string
          version?: number
        }
        Update: {
          benefit_amount?: number | null
          created_at?: string
          created_by?: string
          eligibility?: string
          id?: string
          max_amount?: number | null
          name?: string
          no_limit?: boolean
          status?: string
          updated_at?: string
          version?: number
        }
        Relationships: []
      }
      welfare_requests: {
        Row: {
          amount: number
          created_at: string
          employee_id: string
          hr_note: string | null
          hr_reviewed_at: string | null
          hr_reviewed_by: string | null
          id: string
          management_note: string | null
          management_reviewed_at: string | null
          management_reviewed_by: string | null
          policy_id: string
          policy_snapshot: NonNullable<Json>
          reason: string
          requested_by: string
          status: string
          voucher_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          employee_id: string
          hr_note?: string | null
          hr_reviewed_at?: string | null
          hr_reviewed_by?: string | null
          id?: string
          management_note?: string | null
          management_reviewed_at?: string | null
          management_reviewed_by?: string | null
          policy_id: string
          policy_snapshot: NonNullable<Json>
          reason: string
          requested_by: string
          status?: string
          voucher_id?: string | null
        }
        Update: {
          amount?: number
          created_at?: string
          employee_id?: string
          hr_note?: string | null
          hr_reviewed_at?: string | null
          hr_reviewed_by?: string | null
          id?: string
          management_note?: string | null
          management_reviewed_at?: string | null
          management_reviewed_by?: string | null
          policy_id?: string
          policy_snapshot?: NonNullable<Json>
          reason?: string
          requested_by?: string
          status?: string
          voucher_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "welfare_requests_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "hr_employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "welfare_requests_policy_id_fkey"
            columns: ["policy_id"]
            isOneToOne: false
            referencedRelation: "welfare_policies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "welfare_requests_voucher_id_fkey"
            columns: ["voucher_id"]
            isOneToOne: true
            referencedRelation: "vouchers"
            referencedColumns: ["id"]
          },
        ]
      }
      workflow_documents: {
        Row: {
          created_at: string
          document_name: string
          document_type: string
          file_size: number | null
          file_url: string | null
          id: string
          mime_type: string | null
          notes: string | null
          stage: string
          uploaded_by: string
          uploaded_by_name: string
          workflow_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          document_name: string
          document_type: string
          file_size?: number | null
          file_url?: string | null
          id?: string
          mime_type?: string | null
          notes?: string | null
          stage: string
          uploaded_by: string
          uploaded_by_name: string
          workflow_id: string
        }
        Update: {
          created_at?: string
          document_name?: string
          document_type?: string
          file_size?: number | null
          file_url?: string | null
          id?: string
          mime_type?: string | null
          notes?: string | null
          stage?: string
          uploaded_by?: string
          uploaded_by_name?: string
          workflow_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "workflow_documents_workflow_id_fkey"
            columns: ["workflow_id"]
            isOneToOne: false
            referencedRelation: "consignment_workflows"
            referencedColumns: ["id"]
          },
        ]
      }
      workflow_notifications: {
        Row: {
          action_required: string | null
          action_url: string | null
          actioned_at: string | null
          consignment_ref: string
          created_at: string
          id: string
          is_actioned: boolean
          is_read: boolean
          message: string
          priority: string
          read_at: string | null
          target_department: string
          target_user_id: string | null
          title: string
          workflow_id: string
        }
        ComputedFields: never
        Insert: {
          action_required?: string | null
          action_url?: string | null
          actioned_at?: string | null
          consignment_ref: string
          created_at?: string
          id?: string
          is_actioned?: boolean
          is_read?: boolean
          message: string
          priority?: string
          read_at?: string | null
          target_department: string
          target_user_id?: string | null
          title: string
          workflow_id: string
        }
        Update: {
          action_required?: string | null
          action_url?: string | null
          actioned_at?: string | null
          consignment_ref?: string
          created_at?: string
          id?: string
          is_actioned?: boolean
          is_read?: boolean
          message?: string
          priority?: string
          read_at?: string | null
          target_department?: string
          target_user_id?: string | null
          title?: string
          workflow_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "workflow_notifications_workflow_id_fkey"
            columns: ["workflow_id"]
            isOneToOne: false
            referencedRelation: "consignment_workflows"
            referencedColumns: ["id"]
          },
        ]
      }
      workflow_timeline: {
        Row: {
          created_at: string
          description: string | null
          event_type: string
          id: string
          metadata: Json | null
          performed_by: string | null
          performed_by_name: string | null
          stage: string | null
          title: string
          workflow_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          event_type: string
          id?: string
          metadata?: Json | null
          performed_by?: string | null
          performed_by_name?: string | null
          stage?: string | null
          title: string
          workflow_id: string
        }
        Update: {
          created_at?: string
          description?: string | null
          event_type?: string
          id?: string
          metadata?: Json | null
          performed_by?: string | null
          performed_by_name?: string | null
          stage?: string | null
          title?: string
          workflow_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "workflow_timeline_workflow_id_fkey"
            columns: ["workflow_id"]
            isOneToOne: false
            referencedRelation: "consignment_workflows"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      can_view_delivery_otp: { Args: { _user_id: string }; Returns: boolean }
      cancel_voucher: {
        Args: { _reason: string; _voucher_id: string }
        Returns: {
          bank_connection_id: string | null
          consignment_id: string | null
          created_at: string
          created_by: string | null
          currency: string
          customer_id: string | null
          exchange_rate: number
          ghs_equivalent: number
          id: string
          invoice_id: string | null
          narration: string | null
          party_name: string | null
          payment_method: string | null
          posted_at: string | null
          posted_by: string | null
          reference: string | null
          status: string
          total_amount: number
          updated_at: string
          voucher_date: string
          voucher_no: string | null
          voucher_type: string
        }
        SetofOptions: {
          from: "*"
          to: "vouchers"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      expense_voucher_review: {
        Args: { _decision: string; _id: string; _note: string }
        Returns: undefined
      }
      gen_expense_ref: { Args: Record<PropertyKey, never>; Returns: string }
      get_client_customer_id: { Args: { _user_id: string }; Returns: string }
      get_user_department: {
        Args: { _user_id: string }
        Returns: Database["public"]["Enums"]["department"]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      haversine_m: {
        Args: { lat1: number; lat2: number; lon1: number; lon2: number }
        Returns: number
      }
      hr_active_staff: { Args: Record<PropertyKey, never>; Returns: boolean }
      hr_can_review_employee: { Args: { _employee: string }; Returns: boolean }
      hr_cancel_leave: { Args: { _id: string }; Returns: undefined }
      hr_clock: {
        Args: { _action: string; _duty?: string; _location?: string }
        Returns: string
      }
      hr_ensure_self_employee: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      hr_grant_access: {
        Args: { _role: string; _user: string }
        Returns: undefined
      }
      hr_is_manager: { Args: Record<PropertyKey, never>; Returns: boolean }
      hr_leave_names: {
        Args: Record<PropertyKey, never>
        Returns: {
          employee_id: string
          full_name: string
          staff_id: string
        }[]
      }
      hr_request_leave: {
        Args: { _end: string; _reason: string; _start: string; _type: string }
        Returns: string
      }
      hr_review_leave: {
        Args: { _decision: string; _id: string; _note?: string }
        Returns: undefined
      }
      hr_staff_accounts: {
        Args: Record<PropertyKey, never>
        Returns: {
          department: string
          email: string
          full_name: string
          user_id: string
        }[]
      }
      increment_failed_login: { Args: { _user_id: string }; Returns: undefined }
      is_accounts: { Args: { _user_id: string }; Returns: boolean }
      is_admin: { Args: { _user_id: string }; Returns: boolean }
      is_client: { Args: { _user_id: string }; Returns: boolean }
      notify_client: {
        Args: {
          _action_url: string
          _category: string
          _customer_id: string
          _message: string
          _priority: string
          _reference_id: string
          _reference_type: string
          _title: string
          _type: string
        }
        Returns: undefined
      }
      notify_department: {
        Args: {
          _body: string
          _consignment_id: string
          _consignment_ref: string
          _department: string
          _link: string
          _title: string
          _type: string
        }
        Returns: undefined
      }
      post_voucher: {
        Args: { _voucher_id: string }
        Returns: {
          bank_connection_id: string | null
          consignment_id: string | null
          created_at: string
          created_by: string | null
          currency: string
          customer_id: string | null
          exchange_rate: number
          ghs_equivalent: number
          id: string
          invoice_id: string | null
          narration: string | null
          party_name: string | null
          payment_method: string | null
          posted_at: string | null
          posted_by: string | null
          reference: string | null
          status: string
          total_amount: number
          updated_at: string
          voucher_date: string
          voucher_no: string | null
          voucher_type: string
        }
        SetofOptions: {
          from: "*"
          to: "vouchers"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      reset_failed_login: { Args: { _user_id: string }; Returns: undefined }
      scan_trip_alerts: { Args: Record<PropertyKey, never>; Returns: undefined }
      welfare_cancel: { Args: { _id: string }; Returns: undefined }
      welfare_is_hr: { Args: Record<PropertyKey, never>; Returns: boolean }
      welfare_is_management: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      welfare_payment_status: {
        Args: { _id: string }
        Returns: {
          posted_at: string
          status: string
          voucher_no: string
        }[]
      }
      welfare_review: {
        Args: { _decision: string; _id: string; _note: string; _stage: string }
        Returns: string
      }
      welfare_save_policy: {
        Args: {
          _benefit: number
          _eligibility: string
          _id: string
          _max: number
          _name: string
          _no_limit: boolean
          _status: string
        }
        Returns: string
      }
      welfare_submit: {
        Args: { _amount: number; _policy: string; _reason: string }
        Returns: string
      }
    }
    Enums: {
      app_role: "super_admin" | "admin" | "manager" | "staff"
      department:
        | "operations"
        | "documentation"
        | "accounts"
        | "marketing"
        | "customer_service"
        | "warehouse"
        | "management"
        | "super_admin"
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
      app_role: ["super_admin", "admin", "manager", "staff"],
      department: [
        "operations",
        "documentation",
        "accounts",
        "marketing",
        "customer_service",
        "warehouse",
        "management",
        "super_admin",
      ],
    },
  },
} as const
