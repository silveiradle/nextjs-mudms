"use client";

import { ReactNode } from "react";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { Button, ConfigProvider, Dropdown, Layout, Menu, MenuProps } from "antd";
import { PieChartOutlined, ShopOutlined, UserOutlined, SettingOutlined, LogoutOutlined, ProfileOutlined, HomeOutlined } from "@ant-design/icons";
import Link from "next/link";
import Image
    from "next/image";
import { usePathname } from "next/navigation";
import { Header } from "antd/es/layout/layout";
const { Content, Sider } = Layout;

interface AuthLayoutProps {
    children: ReactNode;
}

const AuthLayout: React.FC<AuthLayoutProps> = ({ children }) => {
    const pathname = usePathname();
    const items: MenuProps['items'] = [
        {
            key: '1',
            label: 'Perfil',
            icon: <ProfileOutlined />,
        }, {
            key: '2',
            label: 'Configurações',
            icon: <SettingOutlined />,
        }, {
            key: '3',
            label: 'Sair',
            icon: <LogoutOutlined />,
            onClick: () => { }
        },
    ];

    return (
        <AntdRegistry>
            <ConfigProvider theme={{
                token: {
                    colorPrimary: "#000017",
                    borderRadius: 6,
                }
            }}>
                <Layout >
                    {/* Sidebar */}
                    <Sider width={220}>
                        <div className="p-2 text-center text-lg font-bold text-white bg-gradient-to-l from-accent to-secondary">
                            <div className="flex flex-row items-center justify-center">
                                <Image
                                    width={45}
                                    height={45}
                                    src="/assets/images/logo.png"
                                    alt="Logo MU Dimension"
                                    style={{ width: "auto", height: "auto" }}
                                />
                                <p className="font-bold text-white">
                                    MU DIMENSION
                                </p>
                            </div>
                        </div>
                        <Menu
                            theme="dark"
                            mode="vertical"
                            defaultSelectedKeys={["1"]}
                            selectedKeys={[pathname]}
                            style={{
                                background: "#060826",
                                height: "100vh",
                                padding: "12px",
                            }}
                            items={[
                                { key: "1", icon: <HomeOutlined />, label: <Link href="/painel">Início</Link> },
                                { key: "2", icon: <UserOutlined />, label: <Link href="/painel/characters">Meus Personagens</Link> },
                                { key: "3", icon: <ShopOutlined />, label: <Link href="/painel/shop">Loja de Itens</Link> },
                                { key: "4", icon: <PieChartOutlined />, label: <Link href="/painel/dashboard">Dashboard</Link> },
                            ]}
                        />
                    </Sider>

                    <Layout>
                        <Header style={{
                            display: "flex",
                            flexDirection: "row",
                            alignItems: "center",
                            justifyContent: "space-between"
                        }}>
                            <p className="text-white">Painel do jogador</p>

                            <Dropdown
                                menu={{ items }}
                            >
                                <Button>
                                    Minha conta
                                </Button>
                            </Dropdown>
                        </Header>
                        <Content className="m-6 p-6 bg-white rounded-xl shadow-lg">
                            {children}
                        </Content>
                    </Layout>
                </Layout>
            </ConfigProvider>
        </AntdRegistry>
    );
};

export default AuthLayout;
