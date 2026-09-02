import { Module } from "@nestjs/common";
import { UserController } from "./user.controller";
import { UsersService } from "./user.service";
import { CloudinaryService } from "../cloudinary/cloudinary.service";

@Module({
  controllers: [UserController],
  providers: [UsersService,CloudinaryService],
  exports:[UsersService]
})
export class UserModule {}