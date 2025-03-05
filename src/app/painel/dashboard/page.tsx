"use client";

import { Tabs, TabsProps } from "antd";
import AuthLayout from "../authLayout"; 
import CharactersTab from "./_tabs/characters";
import AccountsTab from "./_tabs/accounts";

const CharacterDashboard = () => {

    const items: TabsProps['items'] = [
        {
            key: '1',
            label: 'Início',
            children: 'Início',
        },
        {
            key: '2',
            label: 'Contas',
            children: <AccountsTab />,
        }, {
            key: '3',
            label: 'Personagens',
            children: <CharactersTab />,
        },
    ];


    return (
        <AuthLayout>
            <Tabs defaultActiveKey="1" items={items} />
        </AuthLayout>
    );
};

export default CharacterDashboard;
