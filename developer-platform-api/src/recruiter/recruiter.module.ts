import { Module } from "@nestjs/common";
import { UsersModule } from "../users/users.module";
import { RecruiterController } from "./recruiter.controller";
import { RecruiterService } from "./recruiter.service";

@Module({
  imports: [UsersModule],
  controllers: [RecruiterController],
  providers: [RecruiterService],
})
export class RecruiterModule {}