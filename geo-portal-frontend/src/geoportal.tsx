import { Routes, Route } from 'react-router-dom';
import './fonts/font-mui.css';
import styled from 'styled-components';
// import { BackendConnectedTest } from './components';
import { Header } from './components';
import { Auth } from './pages';

const AppPage = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    width: 100%;
    height: 100%;
`;

const Content = styled.div`
    align-content: center;
    width: 100%;
    height: 100%;
    min-width: 600px;
    min-height: 600px;
`;

// const Footer = () => <div>Подвал</div>;

export const Geoportal = () => {
    return (
        <AppPage>
            <Header />
            <Content>
                <Routes>
                    <Route path="/" element={<div>Главная страница</div>} />
                    <Route path="/login" element={<Auth />} />
                    <Route path="/register" element={<div>Регистрация</div>} />
                    <Route path="/users" element={<div>Пользователи</div>} />
                    <Route path="*" element={<div>Ошибка</div>} />
                </Routes>
            </Content>
            {/*             <Footer />
            <BackendConnectedTest /> */}
        </AppPage>
    );
};
