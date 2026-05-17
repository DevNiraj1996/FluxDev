import { Module } from "@nestjs/common";
import { MessagingModule } from "../messaging/messaging.module";
import { UsersModule } from "../users/users.module";
import { AdminController } from "./admin.controller";
import { AdminService } from "./admin.service";

@Module({
  imports: [UsersModule, MessagingModule],
  controllers: [AdminController],
  providers: [AdminService],
})
export class AdminModule {}