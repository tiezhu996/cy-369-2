import { Card, Progress, Tag, Typography } from "antd";
import type { EquipmentStats, EquipmentBoardResponse } from "../types";

const { Title, Text } = Typography;

const STATUS_CONFIG = {
  sufficient: {
    label: "充足",
    color: "success",
    progressColor: "#52c41a",
  },
  warning: {
    label: "预警",
    color: "warning",
    progressColor: "#faad14",
  },
  shortage: {
    label: "缺货",
    color: "error",
    progressColor: "#ff4d4f",
  },
} as const;

interface EquipmentCardProps {
  item: EquipmentStats;
}

function EquipmentCard({ item }: EquipmentCardProps) {
  const config = STATUS_CONFIG[item.status];
  const rentRate = Math.round((item.rentedCount / item.totalStock) * 100);

  return (
    <Card className="equipment-card" hoverable>
      <div className="equipment-header">
        <span className="equipment-icon">{item.icon}</span>
        <div className="equipment-title">
          <Title level={4} style={{ margin: 0 }}>{item.name}</Title>
          <Tag color={config.color}>{config.label}</Tag>
        </div>
      </div>

      <div className="equipment-stats">
        <div className="stat-item">
          <Text type="secondary">库存总量</Text>
          <strong className="stat-value">{item.totalStock}</strong>
        </div>
        <div className="stat-item">
          <Text type="secondary">在租数</Text>
          <strong className="stat-value rented">{item.rentedCount}</strong>
        </div>
        <div className="stat-item">
          <Text type="secondary">可租</Text>
          <strong className={`stat-value ${item.status}`}>{item.availableCount}</strong>
        </div>
      </div>

      <div className="equipment-progress">
        <div className="progress-label">
          <Text type="secondary">出租率</Text>
          <Text strong>{rentRate}%</Text>
        </div>
        <Progress
          percent={rentRate}
          showInfo={false}
          strokeColor={config.progressColor}
          trailColor="#ebd7ce"
          size="small"
        />
      </div>
    </Card>
  );
}

interface EquipmentBoardProps {
  data: EquipmentBoardResponse;
}

export function EquipmentBoard({ data }: EquipmentBoardProps) {
  const { categories, summary } = data;

  return (
    <section className="equipment-board">
      <div className="board-header">
        <Title level={3} style={{ margin: 0 }}>装备看板</Title>
        <div className="board-summary">
          <Tag color="blue">装备总数：{summary.totalEquipment}</Tag>
          <Tag color="orange">在租：{summary.totalRented}</Tag>
          <Tag color="green">可租：{summary.totalAvailable}</Tag>
          {summary.shortageCategories > 0 && (
            <Tag color="red">缺货类别：{summary.shortageCategories}</Tag>
          )}
        </div>
      </div>

      <div className="equipment-grid">
        {categories.map((item) => (
          <EquipmentCard key={item.category} item={item} />
        ))}
      </div>
    </section>
  );
}
