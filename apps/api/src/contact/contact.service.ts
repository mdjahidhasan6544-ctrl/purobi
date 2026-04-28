import { Injectable } from '@nestjs/common';
import { CreateContactDto } from './dto/create-contact.dto';

@Injectable()
export class ContactService {
  async submit(dto: CreateContactDto) {
    console.log('[Contact Form Submission]', dto);

    return {
      success: true,
      message: 'Thank you for reaching out. We will respond within 24 hours.',
      submittedAt: new Date().toISOString(),
    };
  }
}
