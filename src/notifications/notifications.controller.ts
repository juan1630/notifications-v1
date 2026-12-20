import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Header } from '@nestjs/common';
import { NotificationsService } from './notifications.service.js';
import { CreateNotificationDto } from './dto/create-notification.dto.js';
import { UpdateNotificationDto } from './dto/update-notification.dto.js';
import { AuthGuard } from '../auth/guards/auth/auth.guard.js';
import { UserId } from '../auth/decorators/user-id/user-id.decorator.js';;

@Controller('notifications')
@UseGuards(AuthGuard)
export class NotificationsController {
  constructor(private readonly notificationsService: NotificationsService) {}

  @Post()
  @Header('Cross-Origin-Resource-Policy', 'cross-origin')
  create(@Body() createNotificationDto: CreateNotificationDto, @UserId() userId: string) {
    return this.notificationsService.create(createNotificationDto, userId);
  }

  @Get()
  findAll(
    @UserId() id: string
  ) {
    return this.notificationsService.findAll(id);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.notificationsService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateNotificationDto: UpdateNotificationDto) {
    return this.notificationsService.update(id, updateNotificationDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.notificationsService.remove(id);
  }
}
