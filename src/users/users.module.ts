import { Module } from '@nestjs/common';
import { UsersService } from './users.service';

@Module({
  providers: [UsersService],
  exports: [UsersService] // need to export the service to be used in other modules
})
export class UsersModule { }
