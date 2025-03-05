"use client";

import Character from "@/types/Character";
import AuthLayout from "../authLayout";
import { useEffect, useState } from "react";
import { Badge, Card, Divider, Flex, Spin, Tag, Typography, Row, Col } from "antd";
import getMapNameByID from "@/utils/getMapName";
import getClassImage from "@/utils/getClassImage";
import getClassName from "@/utils/getClassName";

const { Title } = Typography;

const CharactersPage = () => {
  const [characters, setCharacters] = useState<Character[] | null>(null);
  const [isLoading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function fetchCharacters() {
      try {
        const response = await fetch("/api/painel/characters");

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

  return (
    <AuthLayout>
      <Title level={2} style={{ textAlign: "center", marginBottom: "24px" }}>
        Meus Personagens
      </Title>

      {isLoading ? (
        <Flex justify="center" align="center" style={{ height: "50vh" }}>
          <Spin size="large" />
        </Flex>
      ) : (
        <Row gutter={[16, 16]} justify="center">
          {characters?.map((char, index) => (
            <Col key={index} xs={24} sm={12} md={8} lg={6} xl={4}>
              <CharacterCard char={char} />
            </Col>
          ))}
        </Row>
      )}
    </AuthLayout>
  );
};

export default CharactersPage;

// ✅ Interface para as props do Card
interface CharacterCardProps {
  char: Character;
}

const CharacterCard: React.FC<CharacterCardProps> = ({ char }) => {
  return (
    <Badge.Ribbon color="blue" text={`${char.resets} resets`}>
      <Card
        title={<Title level={4} style={{ margin: 0, textAlign: "center" }}>{char.name}</Title>}
        hoverable
        cover={
          // eslint-disable-next-line @next/next/no-img-element
          <img
            alt={`Imagem de ${getClassName(char.class)}`}
            src={getClassImage(char.class)}
            style={{
              borderTopLeftRadius: "8px",
              borderTopRightRadius: "8px",
              height: "180px",
              objectFit: "cover",
            }}
          />
        }
        className="hover:scale-105 transition-transform overflow-hidden"
        style={{
          minWidth: "250px",
          textAlign: "center",
          borderRadius: "12px",
        }}
      >
        <Card.Meta
          title={<span style={{ fontWeight: "bold", fontSize: "16px" }}>{getClassName(char.class)} Lv. {char.level}</span>}
          description={
            <>
              <Divider style={{ margin: "8px 0" }} />
              <p>Último mapa: <Tag>{getMapNameByID(char.mapNumber)}</Tag></p>
              <Row gutter={[8, 8]} justify="center">
                <Col><StatTag label="STR" value={char.strength} color="green" /></Col>
                <Col><StatTag label="AGI" value={char.dexterity} color="yellow" /></Col>
                <Col><StatTag label="VIT" value={char.vitality} color="red" /></Col>
                <Col><StatTag label="ENE" value={char.energy} color="blue" /></Col>
              </Row>
            </>
          }
        />
      </Card>
    </Badge.Ribbon>
  );
};

// ✅ Componente de Tag personalizada para os atributos do personagem
const StatTag: React.FC<{ label: string; value: number; color: string }> = ({ label, value, color }) => (
  <Tag color={color} bordered={false} style={{ fontSize: "14px", padding: "4px 8px" }}>
    {label}: {value >= 32767 ? "Full" : value}
  </Tag>
);
