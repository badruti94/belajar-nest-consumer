/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Controller } from '@nestjs/common';
import { MailService } from './mail.service';
import { Ctx, EventPattern, Payload, RmqContext } from '@nestjs/microservices';

@Controller('mail')
export class MailController {
  constructor(private readonly mailService: MailService) {}

  @EventPattern('send_welcome_email')
  async handleSendWelcomeEmail(
    @Payload() data: { to: string; name: string; subject: string },
    @Ctx() context: RmqContext,
  ) {
    const channel = context.getChannelRef();
    const originalMessage = context.getMessage();

    try {
      await this.mailService.sendWelcomeEmail(data.to, data.name, data.subject);
      channel.ack(originalMessage);
    } catch (error) {
      console.error(`Gagal mengirim email ke ${data.to}:`, error);

      channel.nack(originalMessage, false, true);
    }
  }
}
