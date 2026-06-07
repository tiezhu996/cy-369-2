import { Controller, Get } from "@nestjs/common";
import { EquipmentService } from "./equipment.service";

@Controller()
export class EquipmentController {
  constructor(private readonly equipmentService: EquipmentService) {}

  @Get("equipment/board")
  board() {
    return this.equipmentService.getBoard();
  }

  @Get("api/equipment/board")
  apiBoard() {
    return this.equipmentService.getBoard();
  }
}
