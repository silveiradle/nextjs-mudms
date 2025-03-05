"use client";

import { useEffect, useState } from "react";
import { Col, Row, Statistic, Table, Card, Typography, Tag, Spin } from "antd";
import { UserOutlined, StarOutlined, FireOutlined, GoldOutlined, CrownOutlined, ThunderboltOutlined } from "@ant-design/icons";

const { Title } = Typography;

interface Character {
    accountID: string;
    name: string;
    level: number;
    class: string;
    experience: number;
    // inventory: string;
    strength: number;
    ctlCode: number;
    masterResetCount: number;
    dexterity: number;
    vitality: number;
    energy: number;
    leadership: number;
    money: number;
    life: number;
    maxLife: number;
    mana: number;
    maxMana: number;
    bp: number;
    maxBp: number;
    shield: number;
    maxShield: number;
    resets: number;
    pkLevel: number;
    heroTotal: number;
    duelTotal: number;
    mapNumber: number;
    mapPosX: number;
    mapPosY: number;
}

const CharactersTab = () => {
    const [characters, setCharacters] = useState<Character[] | null>(null);
    const [isLoading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        async function fetchCharacters() {
            try {
                const response = await fetch("/api/dashboard/characters");

                if (!response.ok) throw new Error("Erro ao buscar os personagens");

                const data = await response.json();
                if (!data || !Array.isArray(data.data)) throw new Error("Dados inválidos");

                setCharacters(data.data);
            } catch (err) {
                console.error(err);
                setCharacters(null);
            } finally {
                setLoading(false);
            }
        }

        fetchCharacters();
    }, []);

    // Estatísticas
    const totalCharacters = characters?.length || 0;
    const highestLevel = characters ? Math.max(...characters.map((char) => char.level)) : 0;
    const topExperience = characters ? Math.max(...characters.map((char) => char.experience)) : 0;
    const richestPlayer = characters ? Math.max(...characters.map((char) => char.money)) : 0;
    const averageResets = characters ? (characters.reduce((acc, char) => acc + char.resets, 0) / totalCharacters).toFixed(1) : 0;
    const topDuelWinner = characters ? Math.max(...characters.map((char) => char.duelTotal)) : 0;
    const topHero = characters ? Math.max(...characters.map((char) => char.heroTotal)) : 0;

    return (
        <>
            {
                isLoading ?
                    <Spin />
                    : <div>
                        <Title level={2} style={{ textAlign: "center", marginBottom: "24px" }}>
                            Character Dashboard
                        </Title>

                        {/* Statistics Row */}
                        <Row gutter={[16, 16]} style={{ padding: "24px", marginBottom: "24px" }}>
                            {/* Total Characters */}
                            <Col span={6}>
                                <Card bordered={false} style={{ background: "#e6f7ff", borderLeft: "5px solid #1890ff" }}>
                                    <Statistic title="Total Characters" value={totalCharacters} prefix={<UserOutlined style={{ color: "#1890ff" }} />} />
                                </Card>
                            </Col>

                            {/* Highest Level */}
                            <Col span={6}>
                                <Card bordered={false} style={{ background: "#fffbe6", borderLeft: "5px solid #faad14" }}>
                                    <Statistic title="Highest Level" value={highestLevel} prefix={<StarOutlined style={{ color: "#faad14" }} />} />
                                </Card>
                            </Col>

                            {/* Top Experience */}
                            <Col span={6}>
                                <Card bordered={false} style={{ background: "#fff1f0", borderLeft: "5px solid #f5222d" }}>
                                    <Statistic title="Top Experience" value={topExperience} prefix={<FireOutlined style={{ color: "#f5222d" }} />} />
                                </Card>
                            </Col>

                            {/* Richest Player */}
                            <Col span={6}>
                                <Card bordered={false} style={{ background: "#f6ffed", borderLeft: "5px solid #52c41a" }}>
                                    <Statistic title="Richest Player" value={richestPlayer} prefix={<GoldOutlined style={{ color: "#52c41a" }} />} />
                                </Card>
                            </Col>

                            {/* Average Resets */}
                            <Col span={6}>
                                <Card bordered={false} style={{ background: "#d9f7be", borderLeft: "5px solid #389e0d" }}>
                                    <Statistic title="Average Resets" value={averageResets} suffix="resets" prefix={<ThunderboltOutlined style={{ color: "#389e0d" }} />} />
                                </Card>
                            </Col>

                            {/* Duel Winner */}
                            <Col span={6}>
                                <Card bordered={false} style={{ background: "#ffccc7", borderLeft: "5px solid #cf1322" }}>
                                    <Statistic title="Top Duel Wins" value={topDuelWinner} prefix={<CrownOutlined style={{ color: "#cf1322" }} />} />
                                </Card>
                            </Col>

                            {/* Top Hero */}
                            <Col span={6}>
                                <Card bordered={false} style={{ background: "#efdbff", borderLeft: "5px solid #722ed1" }}>
                                    <Statistic title="Top Hero" value={topHero} prefix={<UserOutlined style={{ color: "#722ed1" }} />} />
                                </Card>
                            </Col>
                        </Row>

                        {/* Table Section */}
                        <Card>
                            <Table
                                loading={isLoading}
                                columns={[
                                    { key: "name", dataIndex: "name", title: "Name" },
                                    { key: "class", dataIndex: "class", title: "Class" },
                                    { key: "level", dataIndex: "level", title: "Level" },
                                    { key: "experience", dataIndex: "experience", title: "Experience" },
                                    { key: "strength", dataIndex: "strength", title: "Strength" },
                                    { key: "dexterity", dataIndex: "dexterity", title: "Dexterity" },
                                    { key: "vitality", dataIndex: "vitality", title: "Vitality" },
                                    { key: "energy", dataIndex: "energy", title: "Energy" },
                                    { key: "money", dataIndex: "money", title: "Money" },
                                    { key: "resets", dataIndex: "resets", title: "Resets" },
                                    {
                                        key: "pkLevel",
                                        dataIndex: "pkLevel",
                                        title: "PK Level",
                                        render: (pkLevel) => (
                                            <Tag color={pkLevel > 0 ? "red" : "green"}>
                                                {pkLevel > 0 ? `PK: ${pkLevel}` : "Inocente"}
                                            </Tag>
                                        ),
                                    },
                                ]}
                                pagination={{ pageSize: 10 }}
                                dataSource={characters || []}
                            />
                        </Card>
                    </div>
            }
        </>
    );
};

export default CharactersTab;
