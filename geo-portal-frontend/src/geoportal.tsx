import { Routes, Route } from 'react-router-dom';
import './fonts/font-mui.css';
import styled from 'styled-components';
import { BackendConnectedTest } from './components';
import { Header } from './components';

const AppPage = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    width: 100%;
    height: 100%;
`;

const Content = styled.div`
    min-width: 600px;
    min-height: 600px;
    background-color: #f0f0f0e3;
`;

const Footer = () => <div>Подвал</div>;

export const Geoportal = () => {
    return (
        <AppPage>
            <Header />
            <Content>
                <Routes>
                    <Route path="/" element={<div>Главная страница</div>} />
                    <Route path="/login" element={<div>Авторизация</div>} />
                    <Route path="/register" element={<div>Регистрация</div>} />
                    <Route path="/users" element={<div>Пользователи</div>} />
                    <Route path="*" element={<div>Ошибка</div>} />
                </Routes>
                <BackendConnectedTest />
            </Content>
            <Footer />
        </AppPage>
    );
};
