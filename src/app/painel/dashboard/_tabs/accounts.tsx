"use client";

import { useEffect, useState } from "react";
import { Col, Row, Statistic, Table, Card, Typography, List, Tag, Spin } from "antd";
import { UserOutlined, ClockCircleOutlined, LoginOutlined, UsergroupAddOutlined } from "@ant-design/icons";

const { Title } = Typography;

interface Account {
    account: string;
    ip: string;
    lastLogin: string;
    lastLogout: string;
    onlineHours: string;
    online: boolean;
}

interface LatestAccount {
    id: string;
    account: string;
}

const AccountsTab = () => {
    const [accountsData, setAccountsData] = useState<Account[] | null>(null);
    const [isLoading, setLoading] = useState<boolean>(true);
    const [latestAccounts, setLatestAccounts] = useState<LatestAccount[] | null>(null);

    useEffect(() => {
        async function fetchAccounts() {
            try {
                const response = await fetch("/api/dashboard/accounts");

                if (!response.ok) {
                    setAccountsData(null);
                    setLoading(false);
                }

                const text = await response.text();

                if (!text) {
                    setAccountsData(null);
                    setLoading(false);
                }

                const data = JSON.parse(text);

                if (!data || !Array.isArray(data.data)) return setAccountsData(null);

                setAccountsData(data.data);
                setLoading(false);
            } catch (err) {
                console.log(err);
                setAccountsData(null);
                return setLoading(false);
            }
        }

        async function fetchLatestAccounts() {
            setLoading(true);
            try {
                const response = await fetch("/api/dashboard/latest");

                if (!response.ok) {
                    setLatestAccounts(null);
                    setLoading(false);
                }

                const text = await response.text();

                if (!text) {
                    setLatestAccounts(null);
                    setLoading(false);
                }

                const data = JSON.parse(text);

                if (!data || !Array.isArray(data.data)) return setLatestAccounts(null);

                setLatestAccounts(data.data);
                setLoading(false);
            } catch (err) {
                console.log(err);
                setLatestAccounts(null);
                return setLoading(false);
            }
        }

        fetchAccounts();
        fetchLatestAccounts();
    }, []);

    return (
        <>
            {
                isLoading ?
                    <Spin />
                    : <div>

                        {/* Dashboard Title */}
                        <Title level={2} style={{ textAlign: "center", marginBottom: "24px" }}>
                            Player Dashboard
                        </Title>

                        {/* Statistics Row */}
                        <Row gutter={[16, 16]} style={{ padding: "24px", marginBottom: "24px" }}>
                            {/* Players Online */}
                            <Col span={6}>
                                <Card bordered={false} style={{ background: "#f6ffed", borderLeft: "5px solid #52c41a" }}>
                                    <Statistic
                                        title="Players Online"
                                        value={accountsData?.filter((acc) => acc.online).length || 0}
                                        prefix={<UserOutlined style={{ color: "#52c41a" }} />}
                                    />
                                </Card>
                            </Col>

                            {/* Total Registered Accounts */}
                            <Col span={6}>
                                <Card bordered={false} style={{ background: "#e6f7ff", borderLeft: "5px solid #1890ff" }}>
                                    <Statistic
                                        title="Total Accounts"
                                        value={accountsData?.length || 0}
                                        prefix={<UsergroupAddOutlined style={{ color: "#1890ff" }} />}
                                    />
                                </Card>
                            </Col>

                            {/* Active Players Today */}
                            <Col span={6}>
                                <Card bordered={false} style={{ background: "#fffbe6", borderLeft: "5px solid #faad14" }}>
                                    <Statistic
                                        title="Active Today"
                                        value={
                                            accountsData?.filter(
                                                (acc) => new Date(acc.lastLogin).toDateString() === new Date().toDateString()
                                            ).length || 0
                                        }
                                        prefix={<LoginOutlined style={{ color: "#faad14" }} />}
                                    />
                                </Card>
                            </Col>

                            {/* Average Online Hours per Player */}
                            <Col span={6}>
                                <Card bordered={false} style={{ background: "#fff1f0", borderLeft: "5px solid #f5222d" }}>
                                    <Statistic
                                        title="Avg. Online Hours"
                                        value={
                                            accountsData?.length
                                                ? (
                                                    accountsData.reduce((sum, acc) => sum + Number(acc.onlineHours), 0) /
                                                    accountsData.length
                                                ).toFixed(2)
                                                : 0
                                        }
                                        suffix="hrs"
                                        prefix={<ClockCircleOutlined style={{ color: "#f5222d" }} />}
                                    />
                                </Card>
                            </Col>
                        </Row>

                        <List
                            header={<div>Últimas contas registradas</div>}
                            bordered
                            dataSource={latestAccounts?.slice(0, 5) || []}
                            renderItem={(acc: LatestAccount) => (
                                <List.Item>
                                    <Tag color="processing">{acc.id}</Tag> - {acc.account}
                                </List.Item>
                            )}
                        />

                        {/* Table Section */}
                        <Card>
                            <Table 
                                loading={isLoading} 
                                columns={[
                                    {
                                        key: "account",
                                        dataIndex: "account",
                                        title: "Conta",
                                    },
                                    {
                                        key: "ip",
                                        dataIndex: "ip",
                                        title: "Endereço IP",
                                    },
                                    {
                                        key: "lastLogin",
                                        dataIndex: "lastLogin",
                                        title: "Último login",
                                        render: (text: string) => new Date(text).toLocaleString("pt-BR"),
                                    },
                                    {
                                        key: "lastLogout",
                                        dataIndex: "lastLogout",
                                        title: "Último logout",
                                        render: (text: string) => new Date(text).toLocaleString("pt-BR"),
                                    },
                                    {
                                        key: "totalTime",
                                        dataIndex: "totalTime",
                                        title: "Último tempo online",
                                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                        render: (_: any, account: Account) => {
                                            const loginDate = new Date(account.lastLogin);
                                            const logoutDate = new Date(account.lastLogout);

                                            if (isNaN(loginDate.getTime()) || isNaN(logoutDate.getTime())) {
                                                return <span style={{ color: "gray" }}>N/A</span>;
                                            }

                                            const diffMs = logoutDate.getTime() - loginDate.getTime();
                                            const totalSeconds = Math.floor(diffMs / 1000);

                                            const hours = Math.floor(totalSeconds / 3600);
                                            const minutes = Math.floor((totalSeconds % 3600) / 60);
                                            const seconds = totalSeconds % 60;

                                            if (account.online) {
                                                return <span className="animate-pulse text-green-600 font-bold">Online</span>;
                                            }

                                            return hours > 0
                                                ? `${hours}h`
                                                : minutes > 0
                                                    ? `${minutes}m`
                                                    : `${seconds}s`;
                                        },
                                    },
                                    {
                                        key: "onlineHours",
                                        dataIndex: "onlineHours",
                                        title: "Horas Online",
                                        render: (text: string) => (
                                            <span className={Number(text) <= 0 ? "text-red-600" : "text-green-700"}>
                                                {text}h
                                            </span>
                                        ),
                                    },
                                ]}
                                pagination={{ pageSize: 10 }}
                                dataSource={accountsData || []}
                            />
                        </Card>
                    </div>
            }</>
    );
};

export default AccountsTab;
