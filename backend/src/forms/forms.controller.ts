import { Body, Controller, HttpException, HttpStatus, Post } from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service';

@Controller('api/v1/forms')
export class FormsController {
  constructor(private readonly supabaseService: SupabaseService) {}

  @Post('volunteer')
  async submitVolunteer(@Body() volunteerData: any) {
    try {
      const result = await this.supabaseService.insertVolunteerApplication(volunteerData);
      return { success: true, data: result };
    } catch (error: any) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Post('donation')
  async submitDonation(@Body() donationData: any) {
    try {
      const result = await this.supabaseService.insertDonation(donationData);
      return { success: true, data: result };
    } catch (error: any) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}