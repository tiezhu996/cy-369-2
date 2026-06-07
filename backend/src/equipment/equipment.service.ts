import { Injectable } from "@nestjs/common";
import { equipmentBoardData, type EquipmentBoardResponse } from "./equipment.data";

@Injectable()
export class EquipmentService {
  getBoard(): EquipmentBoardResponse {
    return equipmentBoardData;
  }

  getHealth() {
    return { status: "ok" };
  }
}
