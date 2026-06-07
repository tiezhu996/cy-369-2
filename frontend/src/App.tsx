import { ConfigProvider, Layout, Button, theme } from "antd";
import { ApiOutlined } from "@ant-design/icons";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import { APP_CODE, APP_NAME, APP_THEME } from "./constants/app";
import { REQUEST_MESSAGES } from "./constants/messages";
import { routes } from "./routes";
import OverviewPage from "./pages/OverviewPage";
import ResourcesPage from "./pages/ResourcesPage";
import AnalyticsPage from "./pages/AnalyticsPage";

const { Header, Content } = Layout;

export default function App() {
  return (
    <ConfigProvider
      theme={{
        algorithm: theme.defaultAlgorithm,
        token: {
          colorPrimary: APP_THEME.accent,
          colorText: APP_THEME.ink,
          colorBgBase: APP_THEME.paper,
          borderRadius: 8,
        },
      }}
    >
      <BrowserRouter>
        <Layout className="app-shell">
          <Header className="topbar">
            <div className="brand-block">
              <span className="brand-code">{APP_CODE}</span>
              <h1 className="brand-title">{APP_NAME}</h1>
            </div>
            <Button type="primary" icon={<ApiOutlined />} href={REQUEST_MESSAGES.healthPath}>
              API Health
            </Button>
          </Header>
          <Content className="workspace">
            <nav className="nav-tabs">
              {routes.map((route) => (
                <NavLink
                  key={route.path}
                  to={route.path}
                  className={({ isActive }) => `nav-tab ${isActive ? "active" : ""}`}
                >
                  {route.label}
                </NavLink>
              ))}
            </nav>

            <Routes>
              <Route path="/" element={<OverviewPage />} />
              <Route path="/resources" element={<ResourcesPage />} />
              <Route path="/analytics" element={<AnalyticsPage />} />
            </Routes>
          </Content>
        </Layout>
      </BrowserRouter>
    </ConfigProvider>
  );
}
