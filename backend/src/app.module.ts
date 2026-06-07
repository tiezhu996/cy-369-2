import { Module } from "@nestjs/common";
import { OverviewController } from "./overview/overview.controller";
import { OverviewService } from "./overview/overview.service";
import { EquipmentController } from "./equipment/equipment.controller";
import { EquipmentService } from "./equipment/equipment.service";
import { AppLogger } from "./common/app.logger";

@Module({
  controllers: [OverviewController, EquipmentController],
  providers: [OverviewService, EquipmentService, AppLogger],
})
export class AppModule {}
