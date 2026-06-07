import { useEffect, useState } from "react";
import { Typography, Alert } from "antd";
import { fetchEquipmentBoard } from "../api/client";
import { localEquipmentBoard } from "../data/workbench";
import type { EquipmentBoardResponse } from "../types";
import { EquipmentBoard } from "../components/EquipmentBoard";

const { Title } = Typography;

export default function ResourcesPage() {
  const [equipmentData, setEquipmentData] = useState<EquipmentBoardResponse>(localEquipmentBoard);
  const [notice, setNotice] = useState<string | null>("使用本地演示数据，后端服务未连接。");

  useEffect(() => {
    fetchEquipmentBoard()
      .then((payload) => {
        setEquipmentData(payload);
        setNotice(null);
      })
      .catch(() => setNotice("使用本地演示数据，后端服务未连接。"));
  }, []);

  return (
    <>
      <section className="hero-panel">
        <Title level={2}>资源管理</Title>
        <p>管理营地各项资源，实时查看装备库存与租赁状态，确保运营顺畅。</p>
      </section>

      {notice && (
        <Alert
          style={{ marginTop: 20 }}
          message={notice}
          type="info"
          showIcon
        />
      )}

      <EquipmentBoard data={equipmentData} />
    </>
  );
}
