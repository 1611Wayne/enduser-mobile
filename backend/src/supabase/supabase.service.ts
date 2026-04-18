import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

@Injectable()
export class SupabaseService implements OnModuleInit {
  private client!: SupabaseClient;

  constructor(private readonly config: ConfigService) {}

  onModuleInit() {
    const url = this.config.getOrThrow<string>('SUPABASE_URL');
    const serviceRoleKey = this.config.getOrThrow<string>('SUPABASE_SERVICE_ROLE_KEY');

    this.client = createClient(url, serviceRoleKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    });
  }

  getClient(): SupabaseClient {
    return this.client;
  }

  getAnonKey(): string {
    return this.config.getOrThrow<string>('SUPABASE_ANON_KEY');
  }

  getUrl(): string {
    return this.config.getOrThrow<string>('SUPABASE_URL');
  }

  // --- BAYANIHUB WORKFLOW INSERTS ---

  async insertVolunteerApplication(data: any) {
    const { data: result, error } = await this.client
      .from('volunteer_applications') // Targets your specific table
      .insert([data])
      .select();
      
    if (error) throw new Error(`Supabase Error: ${error.message}`);
    return result;
  }

  async insertDonation(data: any) {
    const { data: result, error } = await this.client
      .from('donations') // Targets your specific table
      .insert([data])
      .select();
      
    if (error) throw new Error(`Supabase Error: ${error.message}`);
    return result;
  }
}